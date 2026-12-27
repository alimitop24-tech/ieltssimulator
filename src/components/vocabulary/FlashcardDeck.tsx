import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { getTestInfo } from '../../data/testCatalog';
import { VocabularyItem, VocabularyStatus } from '../../types/exam';

type DeckFilter = 'learning' | 'all' | 'mastered';

interface FlashcardDeckProps {
  items: VocabularyItem[];
  onReview: (
    item: VocabularyItem,
    nextStatus: VocabularyStatus,
    meaningUpdate?: string
  ) => Promise<void>;
  onSwitchToBank: () => void;
}

export function renderContextWithTarget(
  context: string,
  word: string,
  maskTarget = false
): React.ReactNode {
  if (!context) return null;
  const trimmedWord = word.trim();
  if (!trimmedWord) return context;

  const lowerContext = context.toLowerCase();
  const lowerWord = trimmedWord.toLowerCase();
  const idx = lowerContext.indexOf(lowerWord);
  if (idx === -1) return context;

  const before = context.slice(0, idx);
  const match = context.slice(idx, idx + trimmedWord.length);
  const after = context.slice(idx + trimmedWord.length);

  return (
    <>
      {before}
      {maskTarget ? (
        <span className="inline-block px-2 mx-0.5 rounded bg-slate-200 dark:bg-slate-700 font-mono text-xs text-slate-600 dark:text-slate-300 align-baseline">
          _____
        </span>
      ) : (
        <strong className="font-semibold text-[#1e3a5f] dark:text-sky-300 bg-amber-100/80 dark:bg-amber-900/40 px-0.5 rounded">
          {match}
        </strong>
      )}
      {after}
    </>
  );
}

function shuffleIds(ids: string[]): string[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({
  items,
  onReview,
  onSwitchToBank,
}) => {
  const [deckFilter, setDeckFilter] = useState<DeckFilter>(() =>
    items.some((i) => i.status === 'learning') ? 'learning' : 'all'
  );
  const [orderIds, setOrderIds] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [slideDir, setSlideDir] = useState<'next' | 'prev' | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [masteredThisSession, setMasteredThisSession] = useState(0);
  const [sessionDone, setSessionDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [meaningDraft, setMeaningDraft] = useState('');
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const filteredItems = useMemo(() => {
    if (deckFilter === 'learning') return items.filter((i) => i.status === 'learning');
    if (deckFilter === 'mastered') return items.filter((i) => i.status === 'mastered');
    return items;
  }, [items, deckFilter]);

  const itemById = useMemo(() => {
    const map = new Map<string, VocabularyItem>();
    for (const item of filteredItems) {
      map.set(item.id, item);
    }
    return map;
  }, [filteredItems]);

  // Keep order synced when filter changes or items are added/removed
  useEffect(() => {
    const nextIds = filteredItems.map((i) => i.id);
    setOrderIds((prev) => {
      const kept = prev.filter((id) => itemById.has(id));
      const added = nextIds.filter((id) => !kept.includes(id));
      if (kept.length === 0) return nextIds;
      return [...kept, ...added];
    });
  }, [filteredItems, itemById]);

  const deckItems = useMemo(
    () =>
      orderIds
        .map((id) => itemById.get(id))
        .filter((i): i is VocabularyItem => Boolean(i)),
    [orderIds, itemById]
  );

  const safeIndex = deckItems.length > 0 ? Math.min(index, deckItems.length - 1) : 0;
  const activeCard = deckItems[safeIndex] ?? null;

  useEffect(() => {
    setMeaningDraft(activeCard?.meaning ?? '');
  }, [activeCard?.id, activeCard?.meaning]);

  const resetSession = useCallback((nextFilter?: DeckFilter, doShuffle = false) => {
    const target = nextFilter ?? deckFilter;
    const pool =
      target === 'learning'
        ? items.filter((i) => i.status === 'learning')
        : target === 'mastered'
        ? items.filter((i) => i.status === 'mastered')
        : items;
    const ids = pool.map((i) => i.id);
    setOrderIds(doShuffle ? shuffleIds(ids) : ids);
    setIndex(0);
    setFlipped(false);
    setSlideDir(null);
    setShowHint(false);
    setReviewedCount(0);
    setMasteredThisSession(0);
    setSessionDone(false);
  }, [deckFilter, items]);

  const toggleFlip = useCallback(() => {
    setFlipped((f) => !f);
  }, []);

  const handleRate = useCallback(
    async (nextStatus: VocabularyStatus) => {
      if (!activeCard || saving) return;
      setSaving(true);
      const changedMeaning =
        meaningDraft.trim() !== activeCard.meaning.trim() ? meaningDraft.trim() : undefined;
      try {
        await onReview(activeCard, nextStatus, changedMeaning);
        setReviewedCount((c) => c + 1);
        if (nextStatus === 'mastered') {
          setMasteredThisSession((c) => c + 1);
        }
        setFlipped(false);
        setSlideDir('next');
        setShowHint(false);
        if (safeIndex + 1 >= deckItems.length) {
          setSessionDone(true);
        } else {
          setIndex(safeIndex + 1);
        }
      } finally {
        setSaving(false);
      }
    },
    [activeCard, saving, meaningDraft, onReview, safeIndex, deckItems.length]
  );

  const goPrev = useCallback(() => {
    if (deckItems.length === 0) return;
    setSessionDone(false);
    setFlipped(false);
    setSlideDir('prev');
    setShowHint(false);
    setIndex((prev) => (prev - 1 + deckItems.length) % deckItems.length);
  }, [deckItems.length]);

  const goNext = useCallback(() => {
    if (deckItems.length === 0) return;
    setSessionDone(false);
    setFlipped(false);
    setSlideDir('next');
    setShowHint(false);
    setIndex((prev) => (prev + 1) % deckItems.length);
  }, [deckItems.length]);

  // Keyboard shortcuts when not typing in an input/textarea
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (sessionDone || !activeCard) return;

      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        toggleFlip();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (flipped && e.key === '1') {
        e.preventDefault();
        void handleRate('learning');
      } else if (flipped && e.key === '2') {
        e.preventDefault();
        void handleRate('mastered');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCard, flipped, sessionDone, goPrev, goNext, handleRate, toggleFlip]);

  const counts = useMemo(
    () => ({
      learning: items.filter((i) => i.status === 'learning').length,
      all: items.length,
      mastered: items.filter((i) => i.status === 'mastered').length,
    }),
    [items]
  );

  return (
    <div className="space-y-6">
      {/* Deck controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 w-full sm:w-auto overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'learning', label: `Learning (${counts.learning})` },
              { id: 'all', label: `All (${counts.all})` },
              { id: 'mastered', label: `Mastered (${counts.mastered})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setDeckFilter(tab.id);
                resetSession(tab.id, false);
              }}
              className={`flex-1 sm:flex-none min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                deckFilter === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {deckItems.length > 1 && (
          <button
            type="button"
            onClick={() => resetSession(deckFilter, true)}
            className="w-full sm:w-auto min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Shuffle deck</span>
          </button>
        )}
      </div>

      {deckItems.length === 0 ? (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            {deckFilter === 'learning'
              ? 'All saved words are marked mastered.'
              : deckFilter === 'mastered'
              ? 'No mastered words yet.'
              : 'Your vocabulary deck is empty.'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Highlight any difficult word during a Reading test and click Save Word, or add entries directly in the Word Bank.
          </p>
          <button
            type="button"
            onClick={onSwitchToBank}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors"
          >
            Go to Word Bank
          </button>
        </section>
      ) : sessionDone ? (
        <section className="anim-fade-up bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-5 max-w-xl mx-auto">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Review session complete
            </p>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Nice work — {reviewedCount} {reviewedCount === 1 ? 'card' : 'cards'} reviewed
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {masteredThisSession} marked mastered this session.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => resetSession(deckFilter, true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Study again</span>
            </button>
            <button
              type="button"
              onClick={onSwitchToBank}
              className="px-4 py-2 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Back to Word Bank
            </button>
          </div>
        </section>
      ) : activeCard ? (
        <div className="max-w-2xl mx-auto space-y-5">
          {/* Progress indicator */}
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            <span>
              Card {safeIndex + 1} of {deckItems.length}
            </span>
            <span>
              {activeCard.status === 'mastered' ? 'Mastered' : 'Learning'} · {activeCard.reviewCount}{' '}
              {activeCard.reviewCount === 1 ? 'review' : 'reviews'}
            </span>
          </div>

          <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1e3a5f] dark:bg-sky-500 transition-all duration-300"
              style={{ width: `${((safeIndex + 1) / deckItems.length) * 100}%` }}
            />
          </div>

          {/* Interactive Card (3D Y-axis flip) */}
          <div
            key={activeCard.id}
            className={`flashcard-scene ${
              slideDir === 'next'
                ? 'anim-flashcard-next'
                : slideDir === 'prev'
                ? 'anim-flashcard-prev'
                : 'anim-fade-up'
            }`}
          >
            <div
              role="button"
              tabIndex={0}
              aria-label={flipped ? 'Show word front' : 'Flip card to see meaning and context'}
              data-flipped={flipped ? 'true' : 'false'}
              onClick={toggleFlip}
              onTouchStart={(e) => {
                if (e.touches.length !== 1) return;
                touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
              }}
              onTouchEnd={(e) => {
                const start = touchStartRef.current;
                touchStartRef.current = null;
                if (!start || e.changedTouches.length !== 1 || deckItems.length <= 1) return;
                const target = e.target as HTMLElement | null;
                if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')) return;
                const dx = e.changedTouches[0].clientX - start.x;
                const dy = e.changedTouches[0].clientY - start.y;
                if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                  if (dx < 0) goNext();
                  else goPrev();
                }
              }}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  toggleFlip();
                }
              }}
              className="flashcard-3d grid cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e3a5f] dark:focus-visible:ring-sky-400 rounded-xl"
            >
              {/* Front Face */}
              <div
                aria-hidden={flipped}
                className={`flashcard-face col-start-1 row-start-1 min-h-[260px] sm:min-h-[340px] rounded-xl border p-5 sm:p-9 flex flex-col justify-between bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors ${
                  flipped ? 'pointer-events-none' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {activeCard.testId
                      ? `Reading · ${getTestInfo(activeCard.testId).shortTitle}${
                          activeCard.passageTitle ? ` · ${activeCard.passageTitle}` : ''
                        }`
                      : 'Personal Word Bank'}
                  </span>
                  <span className="font-medium">Prompt</span>
                </div>

                <div className="py-8 text-center space-y-5">
                  <h2 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight text-slate-900 dark:text-slate-100 break-words">
                    {activeCard.word}
                  </h2>

                  {activeCard.context && (
                    <div className="space-y-2.5 max-w-lg mx-auto">
                      <button
                        type="button"
                        tabIndex={flipped ? -1 : 0}
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowHint((h) => !h);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline"
                      >
                        {showHint ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Hide sentence hint</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Show sentence hint</span>
                          </>
                        )}
                      </button>
                      {showHint && (
                        <p className="anim-fade-in text-sm font-serif leading-relaxed text-slate-600 dark:text-slate-300">
                          {renderContextWithTarget(activeCard.context, activeCard.word, true)}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex sm:hidden items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
                    <span>Tap card to reveal</span>
                    {deckItems.length > 1 && <span>Swipe left / right</span>}
                  </div>
                  <div className="hidden sm:flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
                    <span>Click card or press Space to reveal</span>
                    <span>Keys: ← / → navigate</span>
                  </div>
                </div>
              </div>

              {/* Back Face */}
              <div
                aria-hidden={!flipped}
                className={`flashcard-face flashcard-face-back col-start-1 row-start-1 min-h-[260px] sm:min-h-[340px] rounded-xl border p-5 sm:p-9 flex flex-col justify-between bg-slate-50 dark:bg-slate-900 border-[#1e3a5f]/40 dark:border-sky-500/40 ${
                  !flipped ? 'pointer-events-none' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {activeCard.testId
                      ? `Reading · ${getTestInfo(activeCard.testId).shortTitle}${
                          activeCard.passageTitle ? ` · ${activeCard.passageTitle}` : ''
                        }`
                      : 'Personal Word Bank'}
                  </span>
                  <span className="font-medium">Answer</span>
                </div>

                <div
                  className="py-5 space-y-5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="space-y-1">
                    <p className="text-lg font-bold font-serif text-slate-900 dark:text-slate-100">
                      {activeCard.word}
                    </p>
                    <label className="block space-y-1 pt-1">
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Meaning, synonym, or study note
                      </span>
                      <textarea
                        rows={2}
                        maxLength={600}
                        tabIndex={flipped ? 0 : -1}
                        value={meaningDraft}
                        onChange={(e) => setMeaningDraft(e.target.value)}
                        placeholder="Write a short definition or synonym to lock it in memory..."
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30 resize-none"
                      />
                    </label>
                  </div>

                  {activeCard.context && (
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-1">
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Original context
                      </p>
                      <p className="text-sm font-serif leading-relaxed text-slate-700 dark:text-slate-300">
                        {renderContextWithTarget(activeCard.context, activeCard.word, false)}
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex sm:hidden items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
                    <span>Tap header to flip back</span>
                    {deckItems.length > 1 && <span>Swipe left / right</span>}
                  </div>
                  <div className="hidden sm:flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
                    <span>Click header or press Space to flip back</span>
                    <span>Keys: 1 Learning · 2 Mastered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Review & Navigation Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
            <div className="sm:order-2 w-full sm:w-auto">
              {flipped ? (
                <div className="grid grid-cols-2 sm:flex items-center gap-2.5 anim-fade-in">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleRate('learning')}
                    className="min-h-[44px] sm:min-h-0 px-4 py-2 text-xs font-semibold rounded-lg sm:rounded-md border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/50 disabled:opacity-50 transition-[background-color,transform] active:scale-95 whitespace-nowrap"
                  >
                    Still learning
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleRate('mastered')}
                    className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg sm:rounded-md bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 disabled:opacity-50 transition-[background-color,transform] active:scale-95 whitespace-nowrap"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Mastered</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={toggleFlip}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-5 py-2 text-xs font-semibold rounded-lg sm:rounded-md bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-[background-color,transform] active:scale-95 whitespace-nowrap"
                >
                  Show Answer
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:contents">
              <button
                type="button"
                onClick={goPrev}
                disabled={deckItems.length <= 1}
                className="sm:order-1 min-h-[42px] sm:min-h-0 inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg sm:rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 transition-[background-color,transform] active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={deckItems.length <= 1}
                className="sm:order-3 min-h-[42px] sm:min-h-0 inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg sm:rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 transition-[background-color,transform] active:scale-95"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
