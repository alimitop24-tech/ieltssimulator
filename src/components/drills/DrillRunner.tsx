import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  ListChecks,
  Loader2,
  MinusCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  AnswerMap,
  DrillMode,
  FontScale,
  HighlightRange,
  ModuleResult,
  SaveDrillPayload,
  SaveVocabularyPayload,
} from '../../types/exam';
import { DrillSet, gradeDrillSet } from '../../services/drillCatalog';
import {
  DrillAnalysisError,
  DrillMistakeAnalysis,
  DrillQuestionAnalysis,
  analyzeDrillMistakes,
  buildSpellingVocabularyPayload,
  extractSpellingMistakes,
  formatDrillMistakeNoteLine,
  runLocalMistakeCheck,
} from '../../services/drillAnalysisService';
import { formatTime, normalizeAnswer } from '../../utils/scoring';
import { PassagePane } from '../exam/PassagePane';
import { LocalAudioPlayer } from '../exam/LocalAudioPlayer';
import { StructuredBlocksView } from '../exam/StructuredExamRenderer';
import { MinsterParkMap } from '../maps/MinsterParkMap';
import { SelectionVocabBar } from '../vocabulary/SelectionVocabBar';

interface DrillRunnerProps {
  drillSet: DrillSet;
  mode: DrillMode;
  timed: boolean;
  fontScale: FontScale;
  user?: User | null;
  origin?: 'drills' | 'plan';
  planDayNumber?: number;
  onSaveTakeawayToPlan?: (dayNumber: number, snippet: string) => void;
  onSignInRequest?: () => void;
  onSaveWord?: (payload: SaveVocabularyPayload) => Promise<'saved' | 'exists' | 'error'>;
  onComplete: (payload: SaveDrillPayload) => Promise<void>;
  onRetryMissed: (missedNumbers: number[]) => void;
  onNextDrill?: () => void;
  onExit: () => void;
  onViewHistory?: () => void;
}

const MAP_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];

export const DrillRunner: React.FC<DrillRunnerProps> = ({
  drillSet,
  mode,
  timed,
  fontScale,
  user = null,
  origin = 'plan',
  planDayNumber,
  onSaveTakeawayToPlan,
  onSignInRequest,
  onSaveWord,
  onComplete,
  onRetryMissed,
  onNextDrill,
  onExit,
  onViewHistory,
}) => {
  const targetSeconds = drillSet.estimatedMinutes * 60;
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [notes, setNotes] = useState('');
  const [highlights, setHighlights] = useState<HighlightRange[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<number>(drillSet.questionNumbers[0] ?? 1);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [paused, setPaused] = useState(false);
  const [instantCheck, setInstantCheck] = useState(false);
  const [submittedQuestions, setSubmittedQuestions] = useState<Record<number, boolean>>({});
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [mobilePane, setMobilePane] = useState<'source' | 'questions'>(
    drillSet.module === 'reading' ? 'source' : 'questions'
  );
  const [splitPct, setSplitPct] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const [reviewData, setReviewData] = useState<{ result: ModuleResult; accuracyPct: number } | null>(null);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [saveError, setSaveError] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<DrillMistakeAnalysis | null>(null);
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiErrorCode, setAiErrorCode] = useState<string | null>(null);
  const [noteSaved, setNoteSaved] = useState(false);
  const [autoLoggedToPlan, setAutoLoggedToPlan] = useState(false);
  const [savedSpellingWords, setSavedSpellingWords] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const readingDeckRef = useRef<HTMLDivElement>(null);
  const listeningContentRef = useRef<HTMLDivElement>(null);
  const submittedRef = useRef(false);

  // Reset state if drillSet changes (e.g. Retry Missed or Next Drill)
  useEffect(() => {
    setAnswers({});
    setFlagged({});
    setNotes('');
    setHighlights([]);
    setSubmittedQuestions({});
    setActiveQuestion(drillSet.questionNumbers[0] ?? 1);
    setElapsedSeconds(0);
    setPaused(false);
    setShowExitConfirm(false);
    setMobilePane(drillSet.module === 'reading' ? 'source' : 'questions');
    setReviewData(null);
    setSaveState('idle');
    setSaveError(null);
    setAiAnalysis(null);
    setAiAnalyzing(false);
    setAiError(null);
    setAiErrorCode(null);
    setNoteSaved(false);
    setAutoLoggedToPlan(false);
    setSavedSpellingWords([]);
    submittedRef.current = false;
  }, [drillSet]);

  // Split pane drag handling
  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSplitPct(Math.max(30, Math.min(70, pct)));
    };
    const handleUp = () => setIsDragging(false);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [isDragging]);

  const answeredCount = useMemo(
    () =>
      drillSet.questionNumbers.filter((qNum) => Boolean((answers[qNum] ?? '').trim())).length,
    [answers, drillSet.questionNumbers]
  );

  const buildDrillPayload = useCallback(
    (result: ModuleResult, accuracyPct: number): SaveDrillPayload => ({
      drillKey: drillSet.drillKey,
      testId: drillSet.testId,
      module: drillSet.module,
      part: drillSet.part,
      questionType: drillSet.questionType,
      sectionLabel: drillSet.sectionLabel,
      rawScore: result.rawScore,
      totalQuestions: result.totalQuestions,
      accuracyPct,
      timeSpentSeconds: result.timeSpentSeconds,
      timed,
      mode,
      ...(drillSet.module === 'reading' && highlights.length > 0
        ? { readingHighlights: highlights }
        : {}),
      completedAtIso: new Date().toISOString(),
    }),
    [drillSet, highlights, mode, timed]
  );

  const handleSubmit = useCallback(async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setPaused(true);
    const graded = gradeDrillSet(
      drillSet.questions,
      answers,
      flagged,
      elapsedSeconds,
      drillSet.module
    );
    setReviewData(graded);

    // Automatically log missed questions into Plan Error Analysis & Notes when run from Plan
    if (origin === 'plan' && planDayNumber && onSaveTakeawayToPlan) {
      const missed = graded.result.results.filter((r) => !r.isCorrect);
      if (missed.length > 0) {
        const localChecked = runLocalMistakeCheck({
          module: drillSet.module,
          part: drillSet.part,
          questionType: drillSet.questionType,
          sectionLabel: drillSet.sectionLabel,
          testTitle: drillSet.testTitle,
          rawScore: graded.result.rawScore,
          totalQuestions: graded.result.totalQuestions,
          planDayNumber,
          mistakes: missed.map((r) => ({
            number: r.meta.number,
            prompt: r.meta.prompt,
            userAnswer: r.userAnswer,
            correctAnswer: r.meta.displayAnswer,
            explanation: r.meta.explanation,
            isUnanswered: r.isUnanswered,
          })),
        });
        const categoryByQ = new Map(
          localChecked.questionFeedback.map((f) => [f.number, f.category])
        );
        const noteLine = formatDrillMistakeNoteLine({
          shortTitle: drillSet.shortTitle,
          part: drillSet.part,
          questionType: drillSet.questionType,
          rawScore: graded.result.rawScore,
          totalQuestions: graded.result.totalQuestions,
          mistakes: missed.map((r) => ({
            number: r.meta.number,
            userAnswer: r.userAnswer,
            correctAnswer: r.meta.displayAnswer,
            isUnanswered: r.isUnanswered,
            category: categoryByQ.get(r.meta.number),
          })),
        });
        if (noteLine) {
          onSaveTakeawayToPlan(planDayNumber, noteLine);
          setAutoLoggedToPlan(true);
        }
      }
    }

    // Automatically save spelling mistakes into Vocabulary -> Spelling Mistakes
    if (onSaveWord) {
      const spellingMistakes = extractSpellingMistakes(
        graded.result.results,
        drillSet.module
      ).slice(0, 15);
      if (spellingMistakes.length > 0) {
        void (async () => {
          const added: string[] = [];
          for (const entry of spellingMistakes) {
            try {
              const status = await onSaveWord(
                buildSpellingVocabularyPayload(entry, drillSet.testId)
              );
              if (status === 'saved') {
                added.push(`${entry.userSpelling} → ${entry.correctWord}`);
              }
            } catch {
              // Ignore individual background auto-save failures
            }
          }
          if (added.length > 0) {
            setSavedSpellingWords(added);
          }
        })();
      }
    }

    setSaveState('saving');
    setSaveError(null);
    try {
      await onComplete(buildDrillPayload(graded.result, graded.accuracyPct));
      setSaveState('saved');
    } catch {
      setSaveState('error');
      setSaveError('Scored successfully, but could not save to cloud history right now.');
    }
  }, [
    answers,
    buildDrillPayload,
    drillSet.module,
    drillSet.part,
    drillSet.questionType,
    drillSet.questions,
    drillSet.sectionLabel,
    drillSet.shortTitle,
    drillSet.testId,
    drillSet.testTitle,
    elapsedSeconds,
    flagged,
    onComplete,
    onSaveTakeawayToPlan,
    onSaveWord,
    origin,
    planDayNumber,
  ]);

  const buildAnalysisPayload = useCallback(() => {
    if (!reviewData) return null;
    const missed = reviewData.result.results.filter((r) => !r.isCorrect);
    if (missed.length === 0) return null;
    return {
      module: drillSet.module,
      part: drillSet.part,
      questionType: drillSet.questionType,
      sectionLabel: drillSet.sectionLabel,
      testTitle: drillSet.testTitle,
      rawScore: reviewData.result.rawScore,
      totalQuestions: reviewData.result.totalQuestions,
      planDayNumber: origin === 'plan' ? planDayNumber : undefined,
      mistakes: missed.map((r) => ({
        number: r.meta.number,
        prompt: r.meta.prompt,
        userAnswer: r.userAnswer,
        correctAnswer: r.meta.displayAnswer,
        explanation: r.meta.explanation,
        isUnanswered: r.isUnanswered,
      })),
    };
  }, [drillSet, origin, planDayNumber, reviewData]);

  const handleAnalyzeMistakes = useCallback(async () => {
    if (!reviewData || aiAnalyzing) return;
    if (!user) {
      onSignInRequest?.();
      return;
    }
    const payload = buildAnalysisPayload();
    if (!payload) return;

    setAiAnalyzing(true);
    setAiError(null);
    setAiErrorCode(null);
    setNoteSaved(false);
    try {
      const analysis = await analyzeDrillMistakes(user, payload);
      setAiAnalysis(analysis);
    } catch (err) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'Unable to analyze mistakes right now. Please try again.'
      );
      if (err instanceof DrillAnalysisError && err.code) {
        setAiErrorCode(err.code);
      } else {
        setAiErrorCode(null);
      }
    } finally {
      setAiAnalyzing(false);
    }
  }, [aiAnalyzing, buildAnalysisPayload, onSignInRequest, reviewData, user]);

  const handleRunLocalCheck = useCallback(() => {
    const payload = buildAnalysisPayload();
    if (!payload) return;
    setAiError(null);
    setAiErrorCode(null);
    setNoteSaved(false);
    setAiAnalysis(runLocalMistakeCheck(payload));
  }, [buildAnalysisPayload]);

  // Timer tick
  useEffect(() => {
    if (paused || reviewData) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, reviewData]);

  // Auto-submit when countdown expires
  useEffect(() => {
    if (!timed || reviewData || submittedRef.current) return;
    if (elapsedSeconds >= targetSeconds) {
      void handleSubmit();
    }
  }, [elapsedSeconds, timed, targetSeconds, reviewData, handleSubmit]);

  const remainingSeconds = Math.max(0, targetSeconds - elapsedSeconds);
  const timerLow = timed && remainingSeconds <= 60;

  const handleAnswerChange = (num: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [num]: value }));
    const meta = drillSet.questions.find((q) => q.number === num);
    if (!meta) return;

    const isSelectionType =
      meta.type === 'Multiple Choice' ||
      meta.type === 'True / False / Not Given' ||
      meta.type === 'Matching' ||
      meta.type === 'Matching Information' ||
      meta.type === 'Matching Headings' ||
      meta.type === 'Choose Two' ||
      meta.type === 'Map Labelling';

    if (isSelectionType) {
      setSubmittedQuestions((prev) => ({ ...prev, [num]: true }));
      return;
    }

    const norm = normalizeAnswer(value.trim());
    const isCorrect = meta.acceptedAnswers.some((a) => normalizeAnswer(a) === norm);
    if (isCorrect) {
      setSubmittedQuestions((prev) => ({ ...prev, [num]: true }));
    } else {
      setSubmittedQuestions((prev) => ({ ...prev, [num]: false }));
    }
  };

  const handleBlurQuestion = (num: number) => {
    const raw = (answers[num] ?? '').trim();
    if (raw.length > 0) {
      setSubmittedQuestions((prev) => ({ ...prev, [num]: true }));
    }
  };

  const handleSubmitQuestion = (num: number) => {
    const raw = (answers[num] ?? '').trim();
    if (raw.length > 0) {
      setSubmittedQuestions((prev) => ({ ...prev, [num]: true }));
      const meta = drillSet.questions.find((q) => q.number === num);
      if (meta) {
        const norm = normalizeAnswer(raw);
        const isCorrect = meta.acceptedAnswers.some((a) => normalizeAnswer(a) === norm);
        if (isCorrect) {
          const idx = drillSet.questionNumbers.indexOf(num);
          if (idx >= 0 && idx < drillSet.questionNumbers.length - 1) {
            const nextQ = drillSet.questionNumbers[idx + 1];
            setTimeout(() => {
              handleJumpToQuestion(nextQ);
            }, 600);
          }
        }
      }
    }
  };

  const handleToggleFlag = (num: number) => {
    setFlagged((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const handleExitRequest = () => {
    if (reviewData || answeredCount === 0) {
      onExit();
    } else {
      setShowExitConfirm(true);
    }
  };

  const handleJumpToQuestion = (num: number) => {
    setActiveQuestion(num);
    if (drillSet.module === 'reading') {
      setMobilePane('questions');
    }
    window.setTimeout(() => {
      const el = document.getElementById(`q-input-${num}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 30);
  };

  const instantFeedback = useMemo(() => {
    if (!instantCheck || reviewData) return null;
    const meta = drillSet.questions.find((q) => q.number === activeQuestion);
    if (!meta) return null;
    const raw = (answers[meta.number] ?? '').trim();
    if (!raw) return null;
    const norm = normalizeAnswer(raw);
    const isCorrect = meta.acceptedAnswers.some((a) => normalizeAnswer(a) === norm);
    const isSubmitted = Boolean(submittedQuestions[meta.number]) || isCorrect;
    return { meta, raw, isCorrect, isSubmitted };
  }, [instantCheck, reviewData, drillSet.questions, activeQuestion, answers, submittedQuestions]);

  const partForRenderer = useMemo(
    () => ({
      part: drillSet.part,
      label: `${drillSet.module === 'reading' ? 'Section' : 'Part'} ${drillSet.part}`,
      title: drillSet.sectionLabel,
      questionRange: [
        drillSet.questionNumbers[0] ?? 1,
        drillSet.questionNumbers[drillSet.questionNumbers.length - 1] ?? 1,
      ] as [number, number],
      blocks: drillSet.blocks,
    }),
    [drillSet]
  );

  // REVIEW SCREEN
  if (reviewData) {
    const missedNumbers = reviewData.result.results
      .filter((r) => !r.isCorrect)
      .map((r) => r.meta.number);

    const feedbackByQuestion = new Map<number, DrillQuestionAnalysis>();
    if (aiAnalysis) {
      for (const item of aiAnalysis.questionFeedback) {
        feedbackByQuestion.set(item.number, item);
      }
    }

    const backLabel = 'Back to 10-Day Plan';
    const doneLabel =
      origin === 'plan' && planDayNumber ? `Back to Day ${planDayNumber}` : 'Done';

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {backLabel}
          </button>
          {onViewHistory && (
            <button
              type="button"
              onClick={onViewHistory}
              className="text-sm font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
            >
              View Drill History
            </button>
          )}
        </div>

        <section className="anim-fade-up bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
            <div className="space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span>{drillSet.shortTitle}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span className="capitalize">{drillSet.module}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{drillSet.questionType}</span>
                {origin === 'plan' && planDayNumber && (
                  <>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>Day {planDayNumber} Plan</span>
                  </>
                )}
                {mode === 'retry_missed' && (
                  <>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>Retry Missed</span>
                  </>
                )}
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                Drill Complete
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">{drillSet.sectionLabel}</p>
            </div>

            <div className="flex items-center gap-6 shrink-0">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Score</p>
                <p className="text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {reviewData.result.rawScore}/{reviewData.result.totalQuestions}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Accuracy</p>
                <p className="text-2xl font-mono font-semibold tabular-nums text-[#1e3a5f] dark:text-sky-400">
                  {reviewData.accuracyPct}%
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Time</p>
                <p className="text-2xl font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {formatTime(reviewData.result.timeSpentSeconds)}
                </p>
              </div>
            </div>
          </div>

          {saveState === 'error' && saveError && (
            <div className="rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-xs text-amber-800 dark:text-amber-300 flex flex-wrap items-center justify-between gap-2">
              <span>{saveError}</span>
              <button
                type="button"
                onClick={async () => {
                  setSaveState('saving');
                  setSaveError(null);
                  try {
                    await onComplete(
                      buildDrillPayload(reviewData.result, reviewData.accuracyPct)
                    );
                    setSaveState('saved');
                  } catch {
                    setSaveState('error');
                    setSaveError('Still unable to save. Your score remains visible here.');
                  }
                }}
                className="font-semibold underline whitespace-nowrap"
              >
                Retry Save
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            {missedNumbers.length > 0 && (
              <button
                type="button"
                onClick={() => onRetryMissed(missedNumbers)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                Retry {missedNumbers.length} Missed
              </button>
            )}
            {onNextDrill && (
              <button
                type="button"
                onClick={onNextDrill}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
              >
                Next Drill (Same Type)
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className="px-4 py-2 text-sm font-medium rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              {doneLabel}
            </button>
            {saveState === 'saved' && (
              <span className="text-xs text-slate-500 dark:text-slate-400 ml-auto">
                Saved to Drill History
              </span>
            )}
          </div>

          {autoLoggedToPlan && planDayNumber && (
            <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/25 px-3.5 py-2 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Your missed questions were automatically added to <strong>Day {planDayNumber} Error Analysis &amp; Notes</strong>.
              </span>
            </div>
          )}

          {savedSpellingWords.length > 0 && (
            <div className="rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/25 px-3.5 py-2 text-xs text-amber-900 dark:text-amber-300 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Saved {savedSpellingWords.length}{' '}
                {savedSpellingWords.length === 1 ? 'spelling mistake' : 'spelling mistakes'} to{' '}
                <strong>Vocabulary List → Spelling Mistakes</strong>:{' '}
                <span className="font-mono">{savedSpellingWords.slice(0, 4).join(', ')}</span>
                {savedSpellingWords.length > 4 ? ` (+${savedSpellingWords.length - 4} more)` : ''}
              </span>
            </div>
          )}
        </section>

        {/* AI Mistake Analysis Panel */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          {missedNumbers.length === 0 ? (
            <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <div>
                <h2 className="text-sm font-semibold">Perfect score on this drill</h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  No mistakes to analyze. Move on to the next drill or mark this task complete in your plan.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#1e3a5f]/10 dark:bg-sky-500/15 text-[#1e3a5f] dark:text-sky-400 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                        {aiAnalysis?.source === 'local'
                          ? 'Local Answer Check (No AI)'
                          : 'AI Mistake Analysis'}
                      </h2>
                      {aiAnalysis?.source === 'local' && (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          Rule-based
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {aiAnalysis
                        ? `Main pattern: ${aiAnalysis.primaryPattern}`
                        : `Identify why you missed ${missedNumbers.length} ${
                            missedNumbers.length === 1 ? 'question' : 'questions'
                          } — spelling, singular/plural, distractors, or paraphrasing.`}
                    </p>
                  </div>
                </div>

                {!aiAnalysis && (
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={aiAnalyzing}
                      onClick={() => void handleAnalyzeMistakes()}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
                    >
                      {aiAnalyzing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : user ? (
                        <>
                          <Sparkles className="w-4 h-4" />
                          Analyze {missedNumbers.length}{' '}
                          {missedNumbers.length === 1 ? 'Mistake' : 'Mistakes'} with AI
                        </>
                      ) : (
                        'Sign in to Analyze with AI'
                      )}
                    </button>
                    {!user && (
                      <button
                        type="button"
                        onClick={handleRunLocalCheck}
                        className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                      >
                        Run Local Check (No AI)
                      </button>
                    )}
                  </div>
                )}

                {aiAnalysis && (
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {origin === 'plan' &&
                      planDayNumber &&
                      onSaveTakeawayToPlan &&
                      aiAnalysis.noteSnippet && (
                        <button
                          type="button"
                          disabled={noteSaved}
                          onClick={() => {
                            onSaveTakeawayToPlan(planDayNumber, aiAnalysis.noteSnippet);
                            setNoteSaved(true);
                          }}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                            noteSaved
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300'
                              : 'border-[#1e3a5f]/30 bg-[#1e3a5f]/5 text-[#1e3a5f] hover:bg-[#1e3a5f]/10 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-sky-300 dark:hover:bg-sky-500/20'
                          }`}
                        >
                          {noteSaved ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Saved to Day {planDayNumber} Notes
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-3.5 h-3.5" />
                              Save to Day {planDayNumber} Notes
                            </>
                          )}
                        </button>
                      )}
                    <button
                      type="button"
                      disabled={aiAnalyzing}
                      onClick={() => void handleAnalyzeMistakes()}
                      className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap disabled:opacity-50"
                    >
                      {aiAnalyzing
                        ? 'Refreshing...'
                        : aiAnalysis.source === 'local'
                        ? 'Try AI Analysis'
                        : 'Re-analyze'}
                    </button>
                  </div>
                )}
              </div>

              {aiAnalyzing && !aiAnalysis && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 px-4 py-3 text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2.5">
                  <Loader2 className="w-4 h-4 animate-spin text-[#1e3a5f] dark:text-sky-400 shrink-0" />
                  <span>Comparing your answers against the correct keys and IELTS traps...</span>
                </div>
              )}

              {aiError && (
                <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 px-4 py-3.5 text-xs text-rose-800 dark:text-rose-200 space-y-2.5">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                    <div className="space-y-1">
                      <p className="leading-relaxed">{aiError}</p>
                      {aiErrorCode === 'PAYMENT_REQUIRED' && (
                        <p className="text-[11px] text-rose-700 dark:text-rose-300">
                          Manage billing in{' '}
                          <a
                            href="https://aistudio.google.com/billing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold underline"
                          >
                            AI Studio Billing
                          </a>{' '}
                          or switch your API key in <strong>Settings &gt; Secrets</strong>.
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pl-6">
                    <button
                      type="button"
                      onClick={handleRunLocalCheck}
                      className="px-3 py-1.5 text-xs font-semibold rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      Run Local Check (No AI)
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleAnalyzeMistakes()}
                      className="px-2.5 py-1.5 text-xs font-semibold underline text-rose-700 dark:text-rose-300"
                    >
                      Try AI Again
                    </button>
                  </div>
                </div>
              )}

              {aiAnalysis && (
                <div className="anim-fade-in space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {aiAnalysis.summary}
                  </p>

                  {aiAnalysis.actionSteps.length > 0 && (
                    <div className="rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/70 p-4 space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Next Drill Focus
                      </p>
                      <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
                        {aiAnalysis.actionSteps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Detailed per-question{' '}
                    {aiAnalysis.source === 'local' ? 'rule-based checks' : 'AI mistake coaching'}{' '}
                    are shown under each missed question below.
                  </p>
                </div>
              )}
            </>
          )}
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
          {reviewData.result.results.map((r) => {
            const aiItem = feedbackByQuestion.get(r.meta.number);
            return (
              <div key={r.meta.number} className="p-5 space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0 flex-1">
                    <span className="inline-flex items-center justify-center min-w-[26px] h-[26px] px-1.5 text-xs font-mono font-semibold rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 tabular-nums shrink-0 mt-0.5">
                      {r.meta.number}
                    </span>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                      {r.meta.prompt}
                    </p>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 whitespace-nowrap ${
                      r.isCorrect
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : r.isUnanswered
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {r.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : r.isUnanswered ? (
                      <MinusCircle className="w-4 h-4" />
                    ) : (
                      <XCircle className="w-4 h-4" />
                    )}
                    {r.isCorrect ? 'Correct' : r.isUnanswered ? 'Unanswered' : 'Incorrect'}
                  </span>
                </div>

                <div className="pl-9 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Your answer: </span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {r.userAnswer.trim() || '—'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Correct answer: </span>
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                      {r.meta.displayAnswer}
                    </span>
                  </div>
                </div>

                <p className="pl-9 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {r.meta.explanation}
                </p>

                {!r.isCorrect && aiItem && (
                  <div className="ml-9 rounded-lg border border-sky-200 dark:border-sky-900/70 bg-sky-50/70 dark:bg-sky-950/30 p-3 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#1e3a5f] dark:text-sky-300">
                        <Sparkles className="w-3 h-3" />
                        {aiAnalysis?.source === 'local' ? 'Local Check (No AI)' : 'AI Feedback'}
                      </span>
                      <span className="text-slate-400 dark:text-slate-500" aria-hidden="true">·</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {aiItem.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {aiItem.reason}
                    </p>
                    <p className="text-xs text-[#1e3a5f] dark:text-sky-300 leading-relaxed">
                      <span className="font-semibold">Tip: </span>
                      {aiItem.tip}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  // ACTIVE DRILL RUNNER
  const questionDeck = (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            <span>{drillSet.shortTitle}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{drillSet.questionType}</span>
          </p>
          <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
            {drillSet.sectionLabel}
          </h2>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {drillSet.module === 'reading' && (
            <button
              type="button"
              onClick={() => setMobilePane('source')}
              className="lg:hidden inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 text-xs font-semibold rounded-md border border-[#1e3a5f]/30 bg-sky-50 text-[#1e3a5f] dark:border-sky-500/40 dark:bg-sky-950/40 dark:text-sky-300 whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Read passage
            </button>
          )}
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer whitespace-nowrap shrink-0">
            <input
              type="checkbox"
              checked={instantCheck}
              onChange={(e) => setInstantCheck(e.target.checked)}
              className="accent-[#1e3a5f] dark:accent-sky-400"
            />
            Instant check
          </label>
        </div>
      </div>

      {/* Compact numbered navigator */}
      <div className="flex flex-wrap items-center gap-1.5">
        {drillSet.questionNumbers.map((num) => {
          const isFocused = activeQuestion === num;
          const isAnswered = Boolean((answers[num] ?? '').trim());
          const isFlagged = Boolean(flagged[num]);
          return (
            <button
              key={num}
              type="button"
              onClick={() => handleJumpToQuestion(num)}
              className={`min-w-[32px] h-8 px-2 text-xs font-mono font-semibold rounded-md border tabular-nums transition-colors ${
                isFocused
                  ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                  : isAnswered
                  ? 'bg-slate-100 text-slate-900 border-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600'
                  : isFlagged
                  ? 'bg-amber-50 text-amber-800 border-amber-400 dark:bg-amber-950/30 dark:text-amber-300 dark:border-amber-600'
                  : 'bg-white text-slate-600 border-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              aria-label={`Jump to question ${num}`}
            >
              {num}
            </button>
          );
        })}
        <span className="ml-auto text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
          {answeredCount}/{drillSet.questionNumbers.length} answered
        </span>
      </div>

      {/* Instant feedback callout */}
      {instantFeedback && instantFeedback.isSubmitted && (
        <div
          key={`fb-${instantFeedback.meta.number}-${instantFeedback.isCorrect ? 'ok' : 'err'}`}
          className={`anim-fade-in rounded-lg border px-4 py-3 text-xs space-y-1 ${
            instantFeedback.isCorrect
              ? 'border-emerald-300 bg-emerald-50/80 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200'
              : 'border-rose-300 bg-rose-50/80 text-rose-900 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-200'
          }`}
        >
          <div className="flex items-center gap-1.5 font-semibold">
            {instantFeedback.isCorrect ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <HelpCircle className="w-4 h-4 shrink-0" />
            )}
            <span>
              Q{instantFeedback.meta.number}:{' '}
              {instantFeedback.isCorrect
                ? 'Correct'
                : `Check again (Answer: ${instantFeedback.meta.displayAnswer})`}
            </span>
          </div>
          <p className="leading-relaxed opacity-90">{instantFeedback.meta.explanation}</p>
        </div>
      )}

      {instantFeedback && !instantFeedback.isSubmitted && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 px-4 py-2.5 text-xs flex items-center justify-between gap-3 text-slate-600 dark:text-slate-400">
          <span>
            Typing answer for <strong>Q{instantFeedback.meta.number}</strong>... Press <strong>Enter</strong> or click Check when finished.
          </span>
          <button
            type="button"
            onClick={() => handleSubmitQuestion(instantFeedback.meta.number)}
            className="px-2.5 py-1 text-xs font-semibold rounded bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 hover:opacity-90 transition-opacity shrink-0"
          >
            Check Answer
          </button>
        </div>
      )}

      {/* Minster Park Map adapter for Test 2 Listening Map Labelling */}
      {drillSet.usesMinsterParkMap && drillSet.mapItems ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <MinsterParkMap
              selectedQuestion={activeQuestion}
              assignedLetters={answers}
              onSelectMarker={(letter) => {
                handleAnswerChange(activeQuestion, letter);
                const idx = drillSet.questionNumbers.indexOf(activeQuestion);
                if (idx >= 0 && idx < drillSet.questionNumbers.length - 1) {
                  setActiveQuestion(drillSet.questionNumbers[idx + 1]);
                }
              }}
            />
          </div>
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-4 divide-y divide-slate-100 dark:divide-slate-800">
            {drillSet.mapItems.map((item) => {
              const isFocused = activeQuestion === item.q;
              return (
                <div
                  key={item.q}
                  id={`q-input-${item.q}`}
                  onClick={() => setActiveQuestion(item.q)}
                  className={`py-2.5 px-2 -mx-2 rounded-md flex items-center justify-between gap-3 cursor-pointer ${
                    isFocused ? 'bg-[#1e3a5f]/5 dark:bg-sky-500/10' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex items-center justify-center min-w-[24px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 tabular-nums shrink-0">
                      {item.q}
                    </span>
                    <span className="text-sm text-slate-800 dark:text-slate-200 truncate">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <select
                      value={(answers[item.q] || '').toUpperCase()}
                      onChange={(e) => handleAnswerChange(item.q, e.target.value)}
                      onFocus={() => setActiveQuestion(item.q)}
                      aria-label={`Question ${item.q}: ${item.label}`}
                      className="w-16 px-2 py-1 text-sm font-mono font-semibold rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      <option value="">—</option>
                      {MAP_LETTERS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleFlag(item.q);
                      }}
                      aria-label={`Flag question ${item.q}`}
                      className={`p-1 rounded ${
                        flagged[item.q]
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-300 hover:text-slate-500 dark:text-slate-600'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" fill={flagged[item.q] ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <StructuredBlocksView
          part={partForRenderer}
          fontScale={fontScale}
          activeQuestion={activeQuestion}
          answers={answers}
          flagged={flagged}
          onFocusQuestion={setActiveQuestion}
          onAnswerChange={handleAnswerChange}
          onToggleFlag={handleToggleFlag}
          onBlurQuestion={handleBlurQuestion}
          onSubmitQuestion={handleSubmitQuestion}
          onMobileReadPassage={
            drillSet.module === 'reading' ? () => setMobilePane('source') : undefined
          }
          hideHeader
        />
      )}
    </div>
  );

  return (
    <div
      className={`flex flex-col bg-slate-50 dark:bg-slate-950 ${
        drillSet.module === 'reading'
          ? 'fixed inset-0 z-50 h-dvh overflow-hidden'
          : 'min-h-[calc(100vh-56px)]'
      }`}
    >
      {/* Compact Drill Action Bar */}
      <div className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-3.5 sm:px-6 py-2.5 shrink-0">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={handleExitRequest}
              className="inline-flex items-center gap-1 min-h-[36px] text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Exit
            </button>
            <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 shrink-0" />
            <p className="sm:hidden text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
              {drillSet.shortTitle} · S{drillSet.part}
            </p>
            <p className="hidden sm:block text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
              {drillSet.questionType} · {drillSet.shortTitle}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-semibold tabular-nums whitespace-nowrap ${
                timerLow
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-700 dark:text-slate-200'
              }`}
              title={timed ? 'Countdown remaining' : 'Elapsed practice time'}
            >
              <Clock className="w-3.5 h-3.5" />
              {timed ? formatTime(remainingSeconds) : formatTime(elapsedSeconds)}
            </span>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume timer' : 'Pause timer'}
              className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => void handleSubmit()}
              className="px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
            >
              Submit Drill
            </button>
          </div>
        </div>

        {showExitConfirm && (
          <div className="anim-fade-in max-w-[1440px] mx-auto mt-2.5 pt-2.5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-700 dark:text-slate-300">
              Leave this drill? Your unsaved answers for this session will be cleared.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="px-2.5 py-1 rounded border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Keep practicing
              </button>
              <button
                type="button"
                onClick={onExit}
                className="px-2.5 py-1 rounded bg-rose-600 text-white hover:bg-rose-700 font-medium"
              >
                Exit drill
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Workspace */}
      {drillSet.module === 'reading' ? (
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden max-w-[1440px] w-full mx-auto">
          {/* Mobile pane switcher */}
          <div className="flex lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
            <button
              type="button"
              onClick={() => setMobilePane('source')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 text-xs font-semibold border-b-2 transition-colors ${
                mobilePane === 'source'
                  ? 'border-[#1e3a5f] text-[#1e3a5f] bg-sky-50/60 dark:border-sky-400 dark:text-sky-400 dark:bg-sky-950/30'
                  : 'border-transparent text-slate-500 dark:text-slate-400'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Passage
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('questions')}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 text-xs font-semibold border-b-2 transition-colors ${
                mobilePane === 'questions'
                  ? 'border-[#1e3a5f] text-[#1e3a5f] bg-sky-50/60 dark:border-sky-400 dark:text-sky-400 dark:bg-sky-950/30'
                  : 'border-transparent text-slate-500 dark:text-slate-400'
              }`}
            >
              <ListChecks className="w-3.5 h-3.5" />
              Questions ({drillSet.questionNumbers.length})
            </button>
          </div>

          <div
            ref={containerRef}
            className={`flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden ${
              isDragging ? 'select-none' : ''
            }`}
          >
            <style>{`@media (min-width: 1024px) { [data-drill-split] { width: ${splitPct}%; } }`}</style>
            {/* Left: Reading Passage with Highlight & Save Word */}
            <div
              data-drill-split
              className={`flex-col min-h-0 min-w-0 lg:h-full overflow-hidden lg:border-r border-slate-200 dark:border-slate-800 lg:shrink-0 ${
                mobilePane === 'source' ? 'flex flex-1 lg:flex-none' : 'hidden lg:flex'
              }`}
            >
              <PassagePane
                testId={drillSet.testId}
                activeSection={drillSet.part}
                activeQuestion={activeQuestion}
                fontScale={fontScale}
                notes={notes}
                highlights={highlights}
                onNotesChange={setNotes}
                onAddHighlight={(h) => setHighlights((prev) => [...prev, h])}
                onRemoveHighlight={(id) =>
                  setHighlights((prev) => prev.filter((item) => item.id !== id))
                }
                onClearPassageHighlights={(passageId) =>
                  setHighlights((prev) => prev.filter((item) => item.passageId !== passageId))
                }
                onSaveWord={onSaveWord}
              />
            </div>

            {/* Drag divider on desktop */}
            <div
              role="separator"
              aria-orientation="vertical"
              aria-label="Resize passage and questions panes"
              onMouseDown={() => setIsDragging(true)}
              className="hidden lg:block w-1.5 cursor-col-resize bg-slate-100 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-600 transition-colors shrink-0"
            />

            {/* Right: Filtered Question Deck */}
            <div
              ref={readingDeckRef}
              data-drill-split-right
              className={`flex-col flex-1 min-h-0 min-w-0 lg:h-full overflow-y-auto overscroll-contain exam-scroll px-3.5 sm:px-6 py-4 sm:py-6 pb-10 safe-pb bg-slate-50/70 dark:bg-slate-950 ${
                mobilePane === 'questions' ? 'flex' : 'hidden lg:flex'
              }`}
            >
              {questionDeck}
              <SelectionVocabBar
                containerRef={readingDeckRef}
                testId={drillSet.testId}
                sourceLabel={`${drillSet.shortTitle} · Reading Section ${drillSet.part}`}
                onSaveWord={onSaveWord}
              />
            </div>
          </div>
        </div>
      ) : (
        <div ref={listeningContentRef} className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
          <LocalAudioPlayer
            activePart={drillSet.part}
            testLabel={drillSet.testTitle}
          />
          {onSaveWord && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Tip: Select any word or phrase in the questions below to save it to your Vocabulary Builder.
            </p>
          )}
          {questionDeck}
          <SelectionVocabBar
            containerRef={listeningContentRef}
            testId={drillSet.testId}
            sourceLabel={`${drillSet.shortTitle} · Listening Part ${drillSet.part}`}
            onSaveWord={onSaveWord}
          />
        </div>
      )}
    </div>
  );
};
