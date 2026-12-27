import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookmarkPlus, Highlighter, NotebookPen, Trash2, X } from 'lucide-react';
import { FontScale, HighlightRange, SaveVocabularyPayload, TestId } from '../../types/exam';
import { extractSentenceContext } from '../../services/vocabularyService';
import {
  getPassagesFromPackage,
  loadStaticReadingPackage,
  READING_PACKAGE_EVENT,
  TypedPassage,
} from '../../services/readingPackageService';

interface PassagePaneProps {
  testId: TestId;
  activeSection: number;
  activeQuestion: number;
  fontScale: FontScale;
  notes: string;
  highlights: HighlightRange[];
  readOnly?: boolean;
  onSectionChange?: (section: number) => void;
  jumpToPassageId?: string | null;
  onNotesChange: (val: string) => void;
  onAddHighlight: (h: HighlightRange) => void;
  onRemoveHighlight: (id: string) => void;
  onClearPassageHighlights: (passageId: string) => void;
  onSaveWord?: (payload: SaveVocabularyPayload) => Promise<'saved' | 'exists' | 'error'>;
}

const HIGHLIGHTS_AVAILABLE_MSG = 'Select any text in the passage, then click Highlight.';

function renderTextWithHighlights(
  text: string,
  blockHighlights: HighlightRange[],
  onHighlightClick: (h: HighlightRange) => void,
  readOnly = false
): React.ReactNode {
  if (blockHighlights.length === 0) return text;

  const sorted = [...blockHighlights]
    .filter((h) => h.start >= 0 && h.end > h.start && h.start < text.length)
    .sort((a, b) => a.start - b.start);

  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  for (const h of sorted) {
    const start = Math.max(cursor, h.start);
    const end = Math.min(text.length, h.end);
    if (start >= end) continue;

    if (start > cursor) {
      nodes.push(<React.Fragment key={`t-${cursor}`}>{text.slice(cursor, start)}</React.Fragment>);
    }

    nodes.push(
      <mark
        key={h.id}
        className={`exam-highlight ${readOnly ? 'exam-highlight-static cursor-text' : ''}`}
        title={readOnly ? 'Highlighted during exam' : 'Click to remove or manage highlight'}
        onClick={
          readOnly
            ? undefined
            : (e) => {
                e.stopPropagation();
                onHighlightClick(h);
              }
        }
      >
        {text.slice(start, end)}
      </mark>
    );
    cursor = end;
  }

  if (cursor < text.length) {
    nodes.push(<React.Fragment key={`t-${cursor}`}>{text.slice(cursor)}</React.Fragment>);
  }

  return nodes;
}

export const PassagePane: React.FC<PassagePaneProps> = ({
  testId,
  activeSection,
  activeQuestion,
  fontScale,
  notes,
  highlights,
  readOnly = false,
  onSectionChange,
  jumpToPassageId = null,
  onNotesChange,
  onAddHighlight,
  onRemoveHighlight,
  onClearPassageHighlights,
  onSaveWord,
}) => {
  const [passages, setPassages] = useState<TypedPassage[]>(() => getPassagesFromPackage(testId));
  const [loading, setLoading] = useState(() => getPassagesFromPackage(testId).length === 0);
  const [leftTab, setLeftTab] = useState<'passage' | 'notes'>('passage');
  const [manualPassageId, setManualPassageId] = useState<string | null>(null);
  const [highlightHint, setHighlightHint] = useState<string | null>(null);
  const [selectedSnippet, setSelectedSnippet] = useState<string>('');
  const [overlappingHighlightIds, setOverlappingHighlightIds] = useState<string[]>([]);
  const [tappedHighlight, setTappedHighlight] = useState<HighlightRange | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const syncPassages = useCallback(() => {
    const next = getPassagesFromPackage(testId);
    setPassages(next);
    return next;
  }, [testId]);

  useEffect(() => {
    const initial = syncPassages();
    if (initial.length > 0) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    void loadStaticReadingPackage(testId).then((pkg) => {
      if (cancelled) return;
      setPassages(pkg?.passages ?? getPassagesFromPackage(testId));
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [testId, syncPassages]);

  useEffect(() => {
    const onPackageChange = (e: Event) => {
      const detail = (e as CustomEvent<{ testId?: TestId }>).detail;
      if (!detail?.testId || detail.testId === testId) {
        syncPassages();
        setLoading(false);
      }
    };
    window.addEventListener(READING_PACKAGE_EVENT, onPackageChange);
    return () => window.removeEventListener(READING_PACKAGE_EVENT, onPackageChange);
  }, [testId, syncPassages]);

  useEffect(() => {
    const syncSelection = () => {
      if (leftTab !== 'passage') {
        setSelectedSnippet('');
        setOverlappingHighlightIds([]);
        return;
      }
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        setSelectedSnippet('');
        setOverlappingHighlightIds([]);
        return;
      }
      const text = sel.toString().replace(/\s+/g, ' ').trim();
      if (!text) {
        setSelectedSnippet('');
        setOverlappingHighlightIds([]);
        return;
      }
      const range = sel.getRangeAt(0);
      const startNode = range.startContainer;
      const el =
        startNode.nodeType === Node.ELEMENT_NODE
          ? (startNode as HTMLElement)
          : startNode.parentElement;
      const container = scrollRef.current;
      const blockEl = el?.closest('[data-block-id]') as HTMLElement | null;
      if (el && container && container.contains(el) && blockEl) {
        setTappedHighlight(null);
        setSelectedSnippet(text.length > 28 ? `${text.slice(0, 28)}…` : text);
        const blockId = blockEl.getAttribute('data-block-id') || '';
        const preRange = document.createRange();
        preRange.selectNodeContents(blockEl);
        preRange.setEnd(range.startContainer, range.startOffset);
        const selStart = preRange.toString().length;
        const selEnd = selStart + sel.toString().length;
        const overlapping = highlights
          .filter((h) => h.blockId === blockId && h.start < selEnd && h.end > selStart)
          .map((h) => h.id);
        setOverlappingHighlightIds(overlapping);
      } else {
        setSelectedSnippet('');
        setOverlappingHighlightIds([]);
      }
    };
    document.addEventListener('selectionchange', syncSelection);
    return () => document.removeEventListener('selectionchange', syncSelection);
  }, [leftTab, highlights]);

  useEffect(() => {
    if (!jumpToPassageId || passages.length === 0) return;
    const target = passages.find((p) => p.id === jumpToPassageId);
    if (!target) return;
    if (target.section !== activeSection && onSectionChange) {
      onSectionChange(target.section);
    }
    setManualPassageId(target.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jumpToPassageId, passages]);

  const sectionPassages = useMemo(
    () => passages.filter((p) => p.section === activeSection),
    [passages, activeSection]
  );

  const autoPassageId = useMemo(() => {
    const exact = passages.find(
      (p) => activeQuestion >= p.questionRange[0] && activeQuestion <= p.questionRange[1]
    );
    return exact?.id ?? sectionPassages[0]?.id ?? '';
  }, [passages, sectionPassages, activeQuestion]);

  useEffect(() => {
    if (jumpToPassageId) return;
    setManualPassageId(null);
  }, [autoPassageId, jumpToPassageId]);

  const activePassage = useMemo(() => {
    const targetId = manualPassageId ?? jumpToPassageId ?? autoPassageId;
    return sectionPassages.find((p) => p.id === targetId) ?? sectionPassages[0] ?? null;
  }, [sectionPassages, manualPassageId, jumpToPassageId, autoPassageId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
    setTappedHighlight(null);
  }, [activePassage?.id]);

  useEffect(() => {
    if (tappedHighlight && !highlights.some((h) => h.id === tappedHighlight.id)) {
      setTappedHighlight(null);
    }
  }, [highlights, tappedHighlight]);

  const passageHighlights = useMemo(
    () => (activePassage ? highlights.filter((h) => h.passageId === activePassage.id) : []),
    [highlights, activePassage]
  );

  const resolveBlockText = (passage: TypedPassage, blockId: string): string | null => {
    const liMatch = blockId.match(/-(\d+)-li-(\d+)$/);
    if (liMatch) {
      const bIdx = Number(liMatch[1]);
      const liIdx = Number(liMatch[2]);
      return passage.blocks[bIdx]?.items?.[liIdx] ?? null;
    }
    const bIdx = Number(blockId.split('-').pop());
    return passage.blocks[bIdx]?.text ?? null;
  };

  const captureSelection = (emptyMessage: string) => {
    if (!activePassage) return null;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      setHighlightHint(emptyMessage);
      window.setTimeout(() => setHighlightHint(null), 2600);
      return null;
    }

    const selectedText = sel.toString().replace(/\s+/g, ' ').trim();
    if (!selectedText) return null;

    const range = sel.getRangeAt(0);
    const startNode = range.startContainer;
    const blockEl = (
      startNode.nodeType === Node.ELEMENT_NODE
        ? (startNode as HTMLElement)
        : startNode.parentElement
    )?.closest('[data-block-id]') as HTMLElement | null;

    if (!blockEl) {
      setHighlightHint('Select text inside a paragraph to highlight or save.');
      window.setTimeout(() => setHighlightHint(null), 2400);
      return null;
    }

    const blockId = blockEl.getAttribute('data-block-id') || '';
    const blockText = resolveBlockText(activePassage, blockId);
    if (blockText === null) return null;

    const preRange = document.createRange();
    preRange.selectNodeContents(blockEl);
    preRange.setEnd(range.startContainer, range.startOffset);
    const rawStart = preRange.toString().length;
    const rawLen = sel.toString().length;

    let start = rawStart;
    let end = rawStart + rawLen;
    if (end <= start || start < 0 || start >= blockText.length) {
      const idx = blockText.indexOf(selectedText);
      if (idx === -1) return null;
      start = idx;
      end = idx + selectedText.length;
    } else {
      end = Math.min(blockText.length, end);
    }

    const text = blockText.slice(start, end).trim() || selectedText;
    const context = extractSentenceContext(blockText, start, end);
    sel.removeAllRanges();
    return {
      passage: activePassage,
      blockId,
      start,
      end,
      text,
      context,
    };
  };

  const handleHighlightSelection = () => {
    const captured = captureSelection(HIGHLIGHTS_AVAILABLE_MSG);
    if (!captured) return;
    onAddHighlight({
      id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      passageId: captured.passage.id,
      blockId: captured.blockId,
      start: captured.start,
      end: captured.end,
      text: captured.text,
    });
    setHighlightHint(null);
  };

  const handleSaveWordSelection = async () => {
    if (!onSaveWord) return;
    const captured = captureSelection('Select any word or phrase in the passage, then click Save Word.');
    if (!captured) return;

    if (!readOnly) {
      const alreadyHighlighted = highlights.some(
        (h) =>
          h.passageId === captured.passage.id &&
          h.blockId === captured.blockId &&
          h.start <= captured.start &&
          h.end >= captured.end
      );
      if (!alreadyHighlighted) {
        onAddHighlight({
          id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          passageId: captured.passage.id,
          blockId: captured.blockId,
          start: captured.start,
          end: captured.end,
          text: captured.text,
        });
      }
    }

    const status = await onSaveWord({
      word: captured.text.slice(0, 120),
      context: captured.context,
      testId,
      passageTitle: captured.passage.title.slice(0, 160),
    });

    const label = captured.text.length > 36 ? `${captured.text.slice(0, 36)}...` : captured.text;
    if (status === 'saved') {
      setHighlightHint(`Saved "${label}" to Vocabulary Builder.`);
    } else if (status === 'exists') {
      setHighlightHint(`"${label}" is already in your Vocabulary Builder.`);
    } else {
      setHighlightHint('Could not save word right now. Please try again.');
    }
    window.setTimeout(() => setHighlightHint(null), 2800);
  };

  const handleHighlightClick = (h: HighlightRange) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed) return;
      setTappedHighlight((prev) => (prev?.id === h.id ? null : h));
      return;
    }
    onRemoveHighlight(h.id);
  };

  const handleSaveTappedHighlight = async () => {
    if (!onSaveWord || !tappedHighlight || !activePassage) return;
    const blockText = resolveBlockText(activePassage, tappedHighlight.blockId);
    const context = blockText
      ? extractSentenceContext(blockText, tappedHighlight.start, tappedHighlight.end)
      : tappedHighlight.text;
    const status = await onSaveWord({
      word: tappedHighlight.text.slice(0, 120),
      context,
      testId,
      passageTitle: activePassage.title.slice(0, 160),
    });
    const label =
      tappedHighlight.text.length > 36
        ? `${tappedHighlight.text.slice(0, 36)}...`
        : tappedHighlight.text;
    if (status === 'saved') {
      setHighlightHint(`Saved "${label}" to Vocabulary Builder.`);
    } else if (status === 'exists') {
      setHighlightHint(`"${label}" is already in your Vocabulary Builder.`);
    } else {
      setHighlightHint('Could not save word right now. Please try again.');
    }
    setTappedHighlight(null);
    window.setTimeout(() => setHighlightHint(null), 2800);
  };

  const handleDeletePopupHighlight = () => {
    if (tappedHighlight) {
      onRemoveHighlight(tappedHighlight.id);
      setTappedHighlight(null);
      return;
    }
    if (overlappingHighlightIds.length > 0) {
      overlappingHighlightIds.forEach((id) => onRemoveHighlight(id));
      window.getSelection()?.removeAllRanges();
      setOverlappingHighlightIds([]);
      setSelectedSnippet('');
    }
  };

  const proseSizeClass =
    fontScale === 'lg'
      ? 'text-[18px] leading-[1.8]'
      : fontScale === 'sm'
      ? 'text-[14px] leading-[1.68]'
      : 'text-[16px] leading-[1.75]';

  return (
    <div className="flex flex-col flex-1 min-h-0 bg-white dark:bg-slate-900">
      {/* Toolbar */}
      <div className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center lg:flex-wrap justify-between gap-2 shrink-0 overflow-x-auto no-scrollbar">
        <div className="contents">
          {readOnly && onSectionChange ? (
            <div className="flex items-center gap-0.5 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md shrink-0 lg:order-1">
              {([1, 2, 3] as const).map((sec) => {
                const isActive = activeSection === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => {
                      setManualPassageId(null);
                      onSectionChange(sec);
                    }}
                    className={`px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <span className="sm:hidden">S{sec}</span>
                    <span className="hidden sm:inline">Section {sec}</span>
                  </button>
                );
              })}
            </div>
          ) : !readOnly ? (
            <div className="flex items-center gap-0.5 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md shrink-0 lg:order-1">
              <button
                type="button"
                onClick={() => setLeftTab('passage')}
                className={`px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  leftTab === 'passage'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Passage
              </button>
              <button
                type="button"
                onClick={() => {
                  setLeftTab('notes');
                  setTappedHighlight(null);
                }}
                className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  leftTab === 'notes'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <NotebookPen className="w-3 h-3" />
                <span>Notes</span>
              </button>
            </div>
          ) : null}

          {leftTab === 'passage' && activePassage && (
            <div className="hidden lg:flex items-center gap-1.5 shrink-0 lg:order-3 lg:ml-auto">
              {!readOnly && (
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleHighlightSelection}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:bg-amber-900/30 dark:border-amber-700 dark:text-amber-200 dark:hover:bg-amber-900/50 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
                >
                  <Highlighter className="w-3.5 h-3.5" />
                  <span>Highlight</span>
                </button>
              )}
              {onSaveWord && (
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => void handleSaveWordSelection()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded border border-[#1e3a5f]/30 bg-slate-50 text-[#1e3a5f] hover:bg-slate-100 dark:bg-sky-950/50 dark:border-sky-700 dark:text-sky-300 dark:hover:bg-sky-900/40 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  <span>Save Word</span>
                </button>
              )}
              {!readOnly && passageHighlights.length > 0 && (
                <button
                  type="button"
                  onClick={() => onClearPassageHighlights(activePassage.id)}
                  title="Clear highlights on this passage"
                  aria-label="Clear highlights on this passage"
                  className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
              {readOnly && (
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 pl-1 whitespace-nowrap">
                  {passageHighlights.length} {passageHighlights.length === 1 ? 'highlight' : 'highlights'}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Sub-passage switchers when a section has multiple texts */}
        {leftTab === 'passage' && sectionPassages.length > 1 && (
          <div className="flex items-center gap-1 flex-1 min-w-0 lg:flex-initial overflow-x-auto no-scrollbar lg:order-2">
            {sectionPassages.map((p) => {
              const isActive = activePassage?.id === p.id;
              const shortTitle =
                p.title.length > 22 ? `${p.title.slice(0, 22).trim()}…` : p.title;
              const label = `${shortTitle} (Q${p.questionRange[0]}–${p.questionRange[1]})`;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setManualPassageId(p.id)}
                  className={`px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Hint bar */}
      {leftTab === 'passage' && highlightHint && (
        <div className="anim-fade-in px-4 py-1.5 bg-amber-50 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-200 shrink-0">
          {highlightHint}
        </div>
      )}

      {/* Body */}
      {leftTab === 'passage' ? (
        <div className="relative flex-1 min-h-0 flex flex-col">
          <div
            ref={scrollRef}
            onClick={() => {
              if (tappedHighlight) setTappedHighlight(null);
            }}
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain exam-scroll px-4 sm:px-9 py-5 sm:py-8 pb-20 sm:pb-12 safe-pb bg-white dark:bg-slate-900"
          >
            {loading ? (
              <div className="max-w-[66ch] mx-auto space-y-4 animate-pulse">
                <div className="h-6 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-4 w-full bg-slate-100 dark:bg-slate-800/70 rounded" />
                <div className="h-4 w-5/6 bg-slate-100 dark:bg-slate-800/70 rounded" />
                <div className="h-4 w-full bg-slate-100 dark:bg-slate-800/70 rounded" />
              </div>
            ) : activePassage ? (
              <article
                key={activePassage.id}
                className="anim-fade-in max-w-[68ch] mx-auto font-serif text-slate-800 dark:text-slate-200 space-y-5 selection:bg-amber-200/80 dark:selection:bg-amber-600/50"
              >
                <header className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                  {activePassage.instruction && (
                    <p className="font-sans text-xs text-slate-500 dark:text-slate-400 italic">
                      {activePassage.instruction}
                    </p>
                  )}
                  <h2 className="font-sans text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-snug headline-balance">
                    {activePassage.title}
                  </h2>
                  {activePassage.subtitle && (
                    <p className="text-base italic text-slate-600 dark:text-slate-400 leading-relaxed">
                      {activePassage.subtitle}
                    </p>
                  )}
                </header>

                <div className={`space-y-5 ${proseSizeClass}`}>
                  {activePassage.blocks.map((block, idx) => {
                    const blockId = `${activePassage.id}-${idx}`;
                    const blockHighlights = passageHighlights.filter((h) => h.blockId === blockId);
                    const content = block.text
                      ? renderTextWithHighlights(
                          block.text,
                          blockHighlights,
                          handleHighlightClick,
                          readOnly
                        )
                      : null;

                    if (block.type === 'footnote') {
                      return (
                        <p
                          key={blockId}
                          className="font-sans text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-800"
                        >
                          {block.text}
                        </p>
                      );
                    }

                    if (block.type === 'subheading_inline') {
                      return (
                        <p key={blockId} className="leading-[inherit]">
                          {block.title && (
                            <strong className="font-sans font-semibold text-slate-900 dark:text-slate-100 mr-2">
                              {block.title}
                            </strong>
                          )}
                          <span data-block-id={blockId} className="whitespace-pre-line">
                            {content}
                          </span>
                        </p>
                      );
                    }

                    if (block.type === 'subheading') {
                      return (
                        <div key={blockId} className="space-y-1.5 pt-2">
                          {block.title && (
                            <h3 className="font-sans text-base font-semibold text-slate-900 dark:text-slate-100">
                              {block.title}
                            </h3>
                          )}
                          {content && (
                            <p data-block-id={blockId} className="whitespace-pre-line">
                              {content}
                            </p>
                          )}
                        </div>
                      );
                    }

                    if (block.type === 'list') {
                      return (
                        <div key={blockId} className="space-y-2">
                          {content && (
                            <p data-block-id={blockId} className="whitespace-pre-line">
                              {content}
                            </p>
                          )}
                          {block.items && block.items.length > 0 && (
                            <ul className="list-disc pl-6 space-y-1.5">
                              {block.items.map((itemText, liIdx) => {
                                const liBlockId = `${blockId}-li-${liIdx}`;
                                const liHighlights = passageHighlights.filter(
                                  (h) => h.blockId === liBlockId
                                );
                                return (
                                  <li key={liBlockId} data-block-id={liBlockId}>
                                    {renderTextWithHighlights(
                                      itemText,
                                      liHighlights,
                                      handleHighlightClick,
                                      readOnly
                                    )}
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      );
                    }

                    if (block.type === 'section' && block.title) {
                      return (
                        <div key={blockId} className="space-y-1.5 pt-2">
                          <h3 className="font-sans text-base font-semibold text-slate-900 dark:text-slate-100 flex items-baseline gap-2.5">
                            {block.label && (
                              <span className="font-mono font-bold text-[#1e3a5f] dark:text-sky-400">
                                {block.label}
                              </span>
                            )}
                            <span>{block.title}</span>
                          </h3>
                          <p data-block-id={blockId} className="pl-6 whitespace-pre-line">
                            {content}
                          </p>
                        </div>
                      );
                    }

                    if (block.type === 'section' && !block.title) {
                      return (
                        <div key={blockId} className="flex items-start gap-3.5 pt-2">
                          <span className="font-sans text-base font-bold text-[#1e3a5f] dark:text-sky-400 w-5 shrink-0 pt-0.5">
                            {block.label}
                          </span>
                          <p data-block-id={blockId} className="flex-1 min-w-0 whitespace-pre-line">
                            {content}
                          </p>
                        </div>
                      );
                    }

                    const isSectioned = activePassage.blocks.some(
                      (b) => b.type === 'section' && !b.title
                    );
                    return (
                      <p
                        key={blockId}
                        data-block-id={blockId}
                        className={`whitespace-pre-line ${isSectioned ? 'pl-[34px]' : ''}`}
                      >
                        {content}
                      </p>
                    );
                  })}
                </div>

                <footer className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 text-xs font-sans text-slate-400 dark:text-slate-500">
                  <span>
                    Questions {activePassage.questionRange[0]}–{activePassage.questionRange[1]}
                  </span>
                  <span>
                    {readOnly
                      ? onSaveWord
                        ? 'Select text and tap Save Word for flashcards'
                        : 'Highlighted text from this exam attempt'
                      : 'Select text and click Highlight or Save Word for flashcards'}
                  </span>
                </footer>
              </article>
            ) : (
              <div className="max-w-md mx-auto py-12 text-center space-y-3">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  No Reading passage JSON loaded for this test yet.
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Place <code className="font-mono">{testId}.json</code> in{' '}
                  <code className="font-mono">public/assets/reading/</code>.
                </p>
              </div>
            )}
          </div>

          {/* Mobile thumb-zone floating selection / highlight toolbar */}
          {((selectedSnippet && (!readOnly || Boolean(onSaveWord))) ||
            (!readOnly && tappedHighlight)) &&
            activePassage && (
              <div className="lg:hidden anim-pop-bar absolute inset-x-3 bottom-3 z-20 rounded-xl bg-slate-900/95 dark:bg-slate-800/95 text-white shadow-xl border border-white/10 p-2 flex items-center justify-between gap-2 backdrop-blur-md">
                <span className="text-xs text-slate-300 truncate pl-1.5 min-w-0 flex-1">
                  &ldquo;
                  {selectedSnippet ||
                    (tappedHighlight &&
                      (tappedHighlight.text.length > 28
                        ? `${tappedHighlight.text.slice(0, 28)}…`
                        : tappedHighlight.text))}
                  &rdquo;
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {selectedSnippet && (
                    <>
                      {!readOnly && (
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={handleHighlightSelection}
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-amber-300 text-slate-950 transition-transform active:scale-95 whitespace-nowrap shrink-0"
                        >
                          <Highlighter className="w-3.5 h-3.5" />
                          <span>Highlight</span>
                        </button>
                      )}
                      {onSaveWord && (
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => void handleSaveWordSelection()}
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-sky-400 text-slate-950 transition-transform active:scale-95 whitespace-nowrap shrink-0"
                        >
                          <BookmarkPlus className="w-3.5 h-3.5" />
                          <span>Save</span>
                        </button>
                      )}
                      {!readOnly && overlappingHighlightIds.length > 0 && (
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={handleDeletePopupHighlight}
                          aria-label="Delete selected highlight"
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-rose-500 text-white hover:bg-rose-400 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      )}
                    </>
                  )}

                  {!readOnly && !selectedSnippet && tappedHighlight && (
                    <>
                      {onSaveWord && (
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => void handleSaveTappedHighlight()}
                          className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-sky-400 text-slate-950 transition-transform active:scale-95 whitespace-nowrap shrink-0"
                        >
                          <BookmarkPlus className="w-3.5 h-3.5" />
                          <span>Save</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={handleDeletePopupHighlight}
                        aria-label="Delete highlight"
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-rose-500 text-white hover:bg-rose-400 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                      {passageHighlights.length > 1 && (
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            onClearPassageHighlights(activePassage.id);
                            setTappedHighlight(null);
                          }}
                          aria-label="Clear all highlights in passage"
                          className="inline-flex items-center min-h-[40px] px-2.5 py-1.5 text-xs font-medium rounded-lg bg-white/10 text-slate-200 hover:bg-white/20 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
                        >
                          Clear all
                        </button>
                      )}
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setTappedHighlight(null)}
                        aria-label="Close highlight bar"
                        className="inline-flex items-center justify-center min-w-[36px] min-h-[40px] rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-[color,background-color,transform] active:scale-95 shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
        </div>
      ) : (
        <div className="flex-1 min-h-0 flex flex-col p-5 bg-white dark:bg-slate-900">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <NotebookPen className="w-4 h-4 text-[#1e3a5f] dark:text-sky-400" />
              <span>Exam Scratchpad &amp; Clues</span>
            </div>
            {notes && (
              <button
                type="button"
                onClick={() => onNotesChange('')}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600 dark:hover:text-rose-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Record paragraph keywords, synonyms, or heading eliminations as you read. Saved
            automatically to your account.
          </p>
          <textarea
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Record paragraph keywords, synonyms, or clues..."
            className="flex-1 w-full resize-none rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 p-3.5 text-sm font-serif leading-relaxed text-slate-800 dark:text-slate-100"
          />
        </div>
      )}
    </div>
  );
};
