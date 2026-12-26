import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookmarkPlus,
  Check,
  Edit3,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { getTestInfo } from '../../data/testCatalog';
import {
  SPELLING_MISTAKE_TAG,
  isSpellingMistakeItem,
  normalizeWordKey,
} from '../../services/vocabularyService';
import {
  buildSpellingVocabularyPayload,
  extractSpellingMistakes,
} from '../../services/drillAnalysisService';
import {
  ExamAttempt,
  SaveVocabularyPayload,
  TestId,
  VocabularyItem,
  VocabularyStatus,
} from '../../types/exam';
import { FlashcardDeck, renderContextWithTarget } from './FlashcardDeck';

interface VocabularyViewProps {
  items: VocabularyItem[];
  attempts?: ExamAttempt[];
  loading: boolean;
  error: string | null;
  onAddWord: (payload: SaveVocabularyPayload) => Promise<'saved' | 'exists' | 'error'>;
  onUpdateWord: (
    wordId: string,
    updates: { word: string; meaning: string; context: string }
  ) => Promise<void>;
  onReviewWord: (
    item: VocabularyItem,
    nextStatus: VocabularyStatus,
    meaningUpdate?: string
  ) => Promise<void>;
  onDeleteWord: (wordId: string) => Promise<void>;
  onBackHome: () => void;
}

type VocabTab = 'bank' | 'flashcards';
type BankFilter = 'all' | 'spelling' | 'learning' | 'mastered';

interface SpellingCandidate {
  key: string;
  payload: SaveVocabularyPayload;
  userSpelling: string;
  correctWord: string;
  testId: TestId;
  module: 'listening' | 'reading';
}

export const VocabularyView: React.FC<VocabularyViewProps> = ({
  items,
  attempts = [],
  loading,
  error,
  onAddWord,
  onUpdateWord,
  onReviewWord,
  onDeleteWord,
  onBackHome,
}) => {
  const [tab, setTab] = useState<VocabTab>('bank');
  const [filter, setFilter] = useState<BankFilter>('all');
  const [search, setSearch] = useState('');
  const [importingSpellingKey, setImportingSpellingKey] = useState<string | null>(null);

  // Add / Edit modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<VocabularyItem | null>(null);
  const [wordInput, setWordInput] = useState('');
  const [meaningInput, setMeaningInput] = useState('');
  const [contextInput, setContextInput] = useState('');
  const [categoryInput, setCategoryInput] = useState<'vocab' | 'spelling'>('vocab');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const savedSpellingKeys = useMemo(() => {
    const set = new Set<string>();
    for (const item of items) {
      if (isSpellingMistakeItem(item)) {
        set.add(normalizeWordKey(item.word));
      }
    }
    return set;
  }, [items]);

  // Discover spelling mistakes from past completed attempts not yet saved under Spelling Mistakes
  const unimportedSpellingMistakes = useMemo(() => {
    const seen = new Set<string>();
    const list: SpellingCandidate[] = [];
    const sortedAttempts = [...attempts].sort((a, b) => b.dateIso.localeCompare(a.dateIso));
    for (const attempt of sortedAttempts) {
      const modules: Array<['listening' | 'reading', ExamAttempt['listening']]> = [
        ['listening', attempt.listening],
        ['reading', attempt.reading],
      ];
      for (const [mod, modRes] of modules) {
        if (!modRes) continue;
        const entries = extractSpellingMistakes(modRes.results, mod);
        for (const entry of entries) {
          const key = normalizeWordKey(entry.correctWord);
          if (!key || savedSpellingKeys.has(key) || seen.has(key)) continue;
          seen.add(key);
          list.push({
            key,
            payload: buildSpellingVocabularyPayload(entry, attempt.testId),
            userSpelling: entry.userSpelling,
            correctWord: entry.correctWord,
            testId: attempt.testId,
            module: mod,
          });
          if (list.length >= 25) return list;
        }
      }
    }
    return list;
  }, [attempts, savedSpellingKeys]);

  const counts = useMemo(() => {
    const mastered = items.filter((i) => i.status === 'mastered').length;
    const learning = items.length - mastered;
    const spelling = items.filter((i) => isSpellingMistakeItem(i)).length;
    const masteryPct = items.length > 0 ? Math.round((mastered / items.length) * 100) : 0;
    return { total: items.length, spelling, learning, mastered, masteryPct };
  }, [items]);

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (filter === 'spelling' && !isSpellingMistakeItem(item)) return false;
      if ((filter === 'learning' || filter === 'mastered') && item.status !== filter) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.context.toLowerCase().includes(q) ||
        (item.passageTitle ?? '').toLowerCase().includes(q)
      );
    });
  }, [items, filter, search]);

  const openAddModal = () => {
    setEditingItem(null);
    setWordInput('');
    setMeaningInput('');
    setContextInput('');
    setCategoryInput(filter === 'spelling' ? 'spelling' : 'vocab');
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (item: VocabularyItem) => {
    setEditingItem(item);
    setWordInput(item.word);
    setMeaningInput(item.meaning);
    setContextInput(item.context);
    setCategoryInput(isSpellingMistakeItem(item) ? 'spelling' : 'vocab');
    setFormError(null);
    setModalOpen(true);
  };

  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedWord = wordInput.trim();
    if (!cleanedWord) {
      setFormError('Please enter a word or short phrase.');
      return;
    }
    setFormError(null);
    setSubmitting(true);
    try {
      if (editingItem) {
        await onUpdateWord(editingItem.id, {
          word: cleanedWord,
          meaning: meaningInput.trim(),
          context: contextInput.trim(),
        });
        setModalOpen(false);
      } else {
        const res = await onAddWord({
          word: cleanedWord,
          meaning: meaningInput.trim(),
          context: contextInput.trim(),
          passageTitle: categoryInput === 'spelling' ? SPELLING_MISTAKE_TAG : undefined,
        });
        if (res === 'exists') {
          setFormError(
            categoryInput === 'spelling'
              ? 'This word is already saved in Spelling Mistakes.'
              : 'This word is already in your Vocabulary Bank.'
          );
          return;
        }
        if (res === 'error') {
          setFormError('Could not save this word right now. Please try again.');
          return;
        }
        setModalOpen(false);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleImportSpellingOne = async (candidate: SpellingCandidate) => {
    setImportingSpellingKey(candidate.key);
    try {
      await onAddWord(candidate.payload);
    } finally {
      setImportingSpellingKey(null);
    }
  };

  const handleImportSpellingAll = async () => {
    setImportingSpellingKey('__all__');
    try {
      for (const c of unimportedSpellingMistakes) {
        await onAddWord(c.payload);
      }
    } finally {
      setImportingSpellingKey(null);
    }
  };

  const handleToggleStatus = async (item: VocabularyItem) => {
    setBusyId(item.id);
    const nextStatus: VocabularyStatus = item.status === 'mastered' ? 'learning' : 'mastered';
    try {
      await onReviewWord(item, nextStatus);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (wordId: string) => {
    setBusyId(wordId);
    try {
      await onDeleteWord(wordId);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <main className="max-w-6xl mx-auto w-full px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Overview</span>
          </button>
          <h1 className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Vocabulary Builder
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Save words from Reading or Listening sections and review them with interactive flashcards.
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <div className="flex flex-1 sm:flex-none items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setTab('bank')}
              className={`flex-1 sm:flex-none min-h-[38px] px-3 sm:px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                tab === 'bank'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Word Bank
            </button>
            <button
              type="button"
              onClick={() => setTab('flashcards')}
              className={`flex-1 sm:flex-none min-h-[38px] px-3 sm:px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                tab === 'flashcards'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Cards ({counts.total})
            </button>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Word</span>
          </button>
        </div>
      </div>

      {/* Mastery Summary Strip */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Saved Words</p>
            <p className="text-2xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {counts.total}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Spelling Mistakes</p>
            <button
              type="button"
              onClick={() => {
                setTab('bank');
                setFilter('spelling');
              }}
              className="text-2xl font-mono font-bold tabular-nums text-rose-700 dark:text-rose-400 hover:underline"
            >
              {counts.spelling}
            </button>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Still Learning</p>
            <p className="text-2xl font-mono font-bold tabular-nums text-amber-700 dark:text-amber-400">
              {counts.learning}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Mastered</p>
            <p className="text-2xl font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
              {counts.mastered}{' '}
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                ({counts.masteryPct}%)
              </span>
            </p>
          </div>
        </div>
        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 anim-bar-grow transition-all duration-300"
            style={{ width: `${counts.masteryPct}%` }}
          />
        </div>
      </section>

      {error && (
        <p className="text-xs text-rose-700 dark:text-rose-400" role="alert">
          {error}
        </p>
      )}

      {tab === 'flashcards' ? (
        <div key="flashcards-tab" className="anim-fade-in">
          <FlashcardDeck
            items={items}
            onReview={onReviewWord}
            onSwitchToBank={() => setTab('bank')}
          />
        </div>
      ) : (
        <div key="bank-tab" className="space-y-6 anim-fade-in">
          {/* Import tray for past spelling mistakes */}
          {unimportedSpellingMistakes.length > 0 && (
            <section className="bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-900/50 rounded-xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Past Spelling Mistakes Ready to Import ({unimportedSpellingMistakes.length})
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    New spelling slips save automatically on submit. Import older ones from previous Listening and Reading tests here.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={importingSpellingKey !== null}
                  onClick={() => void handleImportSpellingAll()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-50 whitespace-nowrap"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  <span>{importingSpellingKey === '__all__' ? 'Saving...' : 'Save all'}</span>
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 border-t border-slate-100 dark:border-slate-800 pt-1">
                {unimportedSpellingMistakes.slice(0, 8).map((s) => (
                  <div
                    key={s.key}
                    className="py-2 flex items-center justify-between gap-4 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-slate-900 dark:text-slate-100 truncate">
                        <span className="line-through text-rose-600 dark:text-rose-400 mr-2">
                          {s.userSpelling}
                        </span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {s.correctWord}
                        </span>
                      </p>
                      <p className="text-slate-500 dark:text-slate-400">
                        {getTestInfo(s.testId).shortTitle} ·{' '}
                        {s.module === 'listening' ? 'Listening' : 'Reading'}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={importingSpellingKey !== null}
                      onClick={() => void handleImportSpellingOne(s)}
                      className="text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline disabled:opacity-50 whitespace-nowrap shrink-0"
                    >
                      {importingSpellingKey === s.key ? 'Saving...' : 'Save'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Word Bank Table */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center p-0.5 rounded-md bg-slate-100 dark:bg-slate-800 w-full sm:w-auto overflow-x-auto no-scrollbar">
                {(
                  [
                    { id: 'all', label: `All (${counts.total})` },
                    { id: 'spelling', label: `Spelling Mistakes (${counts.spelling})` },
                    { id: 'learning', label: `Learning (${counts.learning})` },
                    { id: 'mastered', label: `Mastered (${counts.mastered})` },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`min-h-[34px] px-3 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
                      filter === f.id
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search words or meanings..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30"
                />
              </div>
            </div>

            {loading ? (
              <div className="p-8 space-y-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-12 rounded-md bg-slate-100 dark:bg-slate-800/60 animate-pulse"
                  />
                ))}
              </div>
            ) : visibleItems.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {filter === 'spelling'
                    ? 'No spelling mistakes saved yet.'
                    : items.length === 0
                    ? 'No vocabulary words saved yet.'
                    : 'No words match your current search or filter.'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  {filter === 'spelling' ? (
                    <>
                      Spelling mistakes from Listening and Reading drills or mock exams are saved here automatically after you submit.
                    </>
                  ) : (
                    <>
                      During any Reading or Listening test or drill, select a word or phrase and tap <strong>Save Word</strong> — it will appear here with its surrounding context.
                    </>
                  )}
                </p>
              </div>
            ) : (
              <>
                {/* Mobile Word Cards */}
                <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
                  {visibleItems.map((item) => (
                    <div key={item.id} className="p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="font-serif font-semibold text-base text-slate-900 dark:text-slate-100 break-words">
                            {item.word}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            <span>{item.testId ? getTestInfo(item.testId).shortTitle : 'Manual'}</span>
                            {isSpellingMistakeItem(item) && (
                              <span className="font-medium text-rose-700 dark:text-rose-400">
                                · Spelling mistake
                              </span>
                            )}
                            <span>·</span>
                            <span
                              className={`font-semibold ${
                                item.status === 'mastered'
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-amber-700 dark:text-amber-400'
                              }`}
                            >
                              {item.status === 'mastered' ? 'Mastered' : 'Learning'}
                            </span>
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={() => void handleToggleStatus(item)}
                            aria-label={
                              item.status === 'mastered'
                                ? `Move ${item.word} back to learning`
                                : `Mark ${item.word} as mastered`
                            }
                            className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 disabled:opacity-50"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(item)}
                            aria-label={`Edit ${item.word}`}
                            className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={() => void handleDelete(item.id)}
                            aria-label={`Delete ${item.word}`}
                            className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 disabled:opacity-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {item.context && (
                        <p className="text-xs font-serif text-slate-600 dark:text-slate-400 leading-relaxed">
                          {renderContextWithTarget(item.context, item.word, false)}
                        </p>
                      )}

                      {item.meaning ? (
                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                          {item.meaning}
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          className="text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline"
                        >
                          Add meaning...
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <th className="py-2.5 px-5">Word &amp; Context</th>
                      <th className="py-2.5 px-4">Meaning / Note</th>
                      <th className="py-2.5 px-4">Source</th>
                      <th className="py-2.5 px-4">Status</th>
                      <th className="py-2.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                    {visibleItems.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors align-top"
                      >
                        <td className="py-3.5 px-5 max-w-[290px]">
                          <p className="font-serif font-semibold text-slate-900 dark:text-slate-100 break-words">
                            {item.word}
                          </p>
                          {item.context && (
                            <p className="text-xs font-serif text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                              {renderContextWithTarget(item.context, item.word, false)}
                            </p>
                          )}
                        </td>
                        <td className="py-3.5 px-4 max-w-[240px]">
                          {item.meaning ? (
                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                              {item.meaning}
                            </p>
                          ) : (
                            <button
                              type="button"
                              onClick={() => openEditModal(item)}
                              className="text-xs text-[#1e3a5f] dark:text-sky-400 hover:underline"
                            >
                              Add meaning...
                            </button>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          <span>{item.testId ? getTestInfo(item.testId).shortTitle : 'Manual'}</span>
                          {isSpellingMistakeItem(item) && (
                            <span className="block text-[11px] font-medium text-rose-700 dark:text-rose-400 mt-0.5">
                              Spelling mistake
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                          <span
                            className={`font-semibold ${
                              item.status === 'mastered'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            {item.status === 'mastered' ? 'Mastered' : 'Learning'}
                          </span>
                          <span className="block font-mono tabular-nums text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                            {item.reviewCount} {item.reviewCount === 1 ? 'review' : 'reviews'}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              disabled={busyId === item.id}
                              onClick={() => void handleToggleStatus(item)}
                              title={
                                item.status === 'mastered'
                                  ? 'Move back to Learning'
                                  : 'Mark as Mastered'
                              }
                              aria-label={
                                item.status === 'mastered'
                                  ? `Move ${item.word} back to learning`
                                  : `Mark ${item.word} as mastered`
                              }
                              className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:border-emerald-300 dark:hover:border-emerald-700 disabled:opacity-50 transition-colors"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditModal(item)}
                              title="Edit word"
                              aria-label={`Edit ${item.word}`}
                              className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#1e3a5f] dark:hover:text-sky-400 transition-colors"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={busyId === item.id}
                              onClick={() => void handleDelete(item.id)}
                              title="Delete word"
                              aria-label={`Delete ${item.word}`}
                              className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 disabled:opacity-50 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              </>
            )}
          </section>
        </div>
      )}

      {/* Add / Edit Word Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-0 sm:p-4 anim-backdrop-in"
          role="dialog"
          aria-modal="true"
          aria-label={editingItem ? 'Edit vocabulary word' : 'Add vocabulary word'}
        >
          <form
            onSubmit={(e) => void handleSaveForm(e)}
            className="w-full max-w-md bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-700 rounded-t-3xl sm:rounded-xl p-5 sm:p-6 pb-6 safe-pb shadow-xl space-y-4 max-h-[92dvh] overflow-y-auto anim-sheet-up sm:anim-modal-in"
          >
            <div className="sm:hidden w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto -mt-1 mb-1" aria-hidden="true" />
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {editingItem ? 'Edit Vocabulary Card' : 'Add Vocabulary Word'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!editingItem && (
              <div className="space-y-1">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  List category
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCategoryInput('vocab')}
                    className={`min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                      categoryInput === 'vocab'
                        ? 'border-[#1e3a5f] bg-[#1e3a5f]/10 text-[#1e3a5f] dark:border-sky-400 dark:bg-sky-500/15 dark:text-sky-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Vocabulary Word
                  </button>
                  <button
                    type="button"
                    onClick={() => setCategoryInput('spelling')}
                    className={`min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                      categoryInput === 'spelling'
                        ? 'border-rose-500 bg-rose-50 text-rose-700 dark:border-rose-400 dark:bg-rose-500/15 dark:text-rose-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Spelling Mistake
                  </button>
                </div>
              </div>
            )}

            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                {categoryInput === 'spelling' ? 'Correct spelling' : 'Word or phrase'}
              </span>
              <input
                type="text"
                required
                maxLength={120}
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                placeholder={categoryInput === 'spelling' ? 'e.g., accommodation' : 'e.g., meticulous'}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Meaning, synonym, or note
              </span>
              <textarea
                rows={3}
                maxLength={600}
                value={meaningInput}
                onChange={(e) => setMeaningInput(e.target.value)}
                placeholder="Showing great attention to detail; very careful and precise."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30 resize-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Context sentence (optional)
              </span>
              <textarea
                rows={2}
                maxLength={500}
                value={contextInput}
                onChange={(e) => setContextInput(e.target.value)}
                placeholder="The research required meticulous documentation over several months."
                className="w-full px-3 py-2 text-sm font-serif rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30 resize-none"
              />
            </label>

            {formError && (
              <p className="text-xs text-rose-700 dark:text-rose-400" role="alert">
                {formError}
              </p>
            )}

            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-full sm:w-auto min-h-[42px] px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto min-h-[42px] px-4 py-2 text-xs font-semibold rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 disabled:opacity-50 transition-[background-color,transform] active:scale-95"
              >
                {submitting ? 'Saving...' : editingItem ? 'Save Changes' : 'Save Word'}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
};
