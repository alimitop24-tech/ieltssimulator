import React, { useEffect, useState } from 'react';
import { BookmarkPlus, CheckCircle2, X } from 'lucide-react';
import { SaveVocabularyPayload, TestId } from '../../types/exam';
import { extractSentenceContext } from '../../services/vocabularyService';

interface SelectionVocabBarProps {
  containerRef: React.RefObject<HTMLElement | null>;
  testId: TestId;
  sourceLabel: string;
  onSaveWord?: (payload: SaveVocabularyPayload) => Promise<'saved' | 'exists' | 'error'>;
}

interface PendingWordSelection {
  word: string;
  context: string;
}

export const SelectionVocabBar: React.FC<SelectionVocabBarProps> = ({
  containerRef,
  testId,
  sourceLabel,
  onSaveWord,
}) => {
  const [selection, setSelection] = useState<PendingWordSelection | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!onSaveWord) return;

    const syncSelection = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        setSelection(null);
        return;
      }

      const raw = sel.toString().replace(/\s+/g, ' ').trim();
      if (!raw) {
        setSelection(null);
        return;
      }

      const range = sel.getRangeAt(0);
      const startNode = range.startContainer;
      const el =
        startNode.nodeType === Node.ELEMENT_NODE
          ? (startNode as HTMLElement)
          : startNode.parentElement;

      const container = containerRef.current;
      if (!el || !container || !container.contains(el)) {
        setSelection(null);
        return;
      }

      // Skip selections inside form controls
      if (el.closest('input, textarea, select')) {
        setSelection(null);
        return;
      }

      const word = raw.slice(0, 120);
      const blockEl = el.closest('li, p, td, label, h3, h4, div') as HTMLElement | null;
      const blockText = (blockEl?.innerText || blockEl?.textContent || raw)
        .replace(/\s+/g, ' ')
        .trim();
      const idx = blockText.toLowerCase().indexOf(word.toLowerCase());
      const context =
        idx >= 0
          ? extractSentenceContext(blockText, idx, idx + word.length)
          : blockText.slice(0, 500);

      setSelection({ word, context });
    };

    document.addEventListener('selectionchange', syncSelection);
    return () => document.removeEventListener('selectionchange', syncSelection);
  }, [containerRef, onSaveWord]);

  if (!onSaveWord) return null;

  const handleSave = async () => {
    if (!selection || saving) return;
    const { word, context } = selection;
    setSaving(true);
    try {
      const status = await onSaveWord({
        word,
        context,
        testId,
        passageTitle: sourceLabel.slice(0, 160),
      });
      window.getSelection()?.removeAllRanges();
      setSelection(null);
      const label = word.length > 36 ? `${word.slice(0, 36)}…` : word;
      if (status === 'saved') {
        setFeedback(`Saved "${label}" to Vocabulary Builder.`);
      } else if (status === 'exists') {
        setFeedback(`"${label}" is already in your Vocabulary Builder.`);
      } else {
        setFeedback('Could not save word right now. Please try again.');
      }
      window.setTimeout(() => setFeedback(null), 2800);
    } finally {
      setSaving(false);
    }
  };

  const snippet = selection
    ? selection.word.length > 30
      ? `${selection.word.slice(0, 30)}…`
      : selection.word
    : '';

  return (
    <>
      {feedback && (
        <div
          role="status"
          className="fixed inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 bottom-20 sm:bottom-6 z-40 max-w-md pointer-events-none"
        >
          <div className="anim-pop-bar rounded-lg bg-slate-900 dark:bg-slate-800 text-white border border-white/10 shadow-lg px-3.5 py-2 text-xs flex items-center gap-2 pointer-events-auto">
            <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="truncate">{feedback}</span>
          </div>
        </div>
      )}

      {selection && (
        <div className="fixed inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:min-w-[320px] sm:max-w-lg bottom-16 sm:bottom-5 z-40">
          <div className="anim-pop-bar rounded-xl bg-slate-900/95 dark:bg-slate-800/95 text-white shadow-xl border border-white/10 p-2 flex items-center justify-between gap-2 backdrop-blur-md">
            <span className="text-xs text-slate-300 truncate pl-1.5 min-w-0 flex-1">
              &ldquo;{snippet}&rdquo;
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={saving}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => void handleSave()}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-400 text-slate-950 hover:bg-sky-300 disabled:opacity-60 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
              >
                <BookmarkPlus className="w-3.5 h-3.5" />
                <span>{saving ? 'Saving...' : 'Save Word'}</span>
              </button>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  window.getSelection()?.removeAllRanges();
                  setSelection(null);
                }}
                aria-label="Dismiss selection bar"
                className="inline-flex items-center justify-center min-w-[36px] min-h-[40px] rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-[color,background-color,transform] active:scale-95 shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
