import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, ChevronUp, Flag, Gift, Highlighter, Lock, Mail, MinusCircle, RotateCcw, Send, XCircle } from 'lucide-react';
import { getTestInfo } from '../../data/testCatalog';
import { formatPrice } from '../../services/paymentService';
import { EvaluationRecord, ExamAttempt, ExamScope, ModuleType, SaveVocabularyPayload, TestCatalogItem, TestId } from '../../types/exam';
import { computeTypeBreakdown, formatTime, getBandDescriptor } from '../../utils/scoring';
import { getTargetBandGap, getWeakestQuestionType } from '../../utils/recommendations';
import { countWords } from '../exam/WritingExam';
import { PassagePane } from '../exam/PassagePane';
import { EvaluationReportCard } from '../examiner/EvaluationReportCard';

interface ResultsViewProps {
  attempt: ExamAttempt;
  targetBand?: number;
  recommendedNext?: TestCatalogItem | null;
  recommendedUnlocked?: boolean;
  priceCents?: number;
  evaluation?: EvaluationRecord;
  submittingReview?: boolean;
  reviewError?: string | null;
  onSubmitForReview?: () => void;
  onWithdrawReview?: (evalId: string) => void;
  onStartNextTest?: (testId: TestId, scope: ExamScope) => void;
  onUnlockNextTest?: (testId: TestId, scope: ExamScope) => void;
  canEmailReport?: boolean;
  emailReportStatus?: 'idle' | 'sending' | 'sent' | 'error';
  emailReportMessage?: string | null;
  onEmailReport?: () => void;
  referralNotice?: string | null;
  onOpenReferral?: () => void;
  onBackHome: () => void;
  onRetake: (scope: ExamScope) => void;
  onReviewInWorkspace?: () => void;
  onEvaluateWithAi?: () => void;
  aiEvaluating?: boolean;
  onStartExaminerCheckout?: () => void;
  onSaveWord?: (payload: SaveVocabularyPayload) => Promise<'saved' | 'exists' | 'error'>;
}

type ReviewFilter = 'all' | 'incorrect' | 'correct' | 'unanswered' | 'flagged';

export const ResultsView: React.FC<ResultsViewProps> = ({
  attempt,
  targetBand = 7.0,
  recommendedNext = null,
  recommendedUnlocked = true,
  priceCents = 200,
  evaluation,
  submittingReview = false,
  reviewError = null,
  onSubmitForReview,
  onWithdrawReview,
  onStartNextTest,
  onUnlockNextTest,
  canEmailReport = false,
  emailReportStatus = 'idle',
  emailReportMessage = null,
  onEmailReport,
  referralNotice = null,
  onOpenReferral,
  onBackHome,
  onRetake,
  onReviewInWorkspace,
  onEvaluateWithAi,
  aiEvaluating = false,
  onStartExaminerCheckout,
  onSaveWord,
}) => {
  const hasWriting = Boolean(attempt.writingTask1?.trim() || attempt.writingTask2?.trim() || attempt.scope === 'writing');
  const writingScoredBand =
    evaluation?.status === 'scored' && typeof evaluation.overallBand === 'number'
      ? evaluation.overallBand
      : null;
  const [showSampleReport, setShowSampleReport] = useState(false);

  const weakestArea = useMemo(() => getWeakestQuestionType(attempt), [attempt]);
  const bandGap = attempt.overallBand > 0 ? getTargetBandGap(attempt.overallBand, targetBand) : 0;

  const sampleEvaluation: EvaluationRecord = useMemo(
    () => ({
      id: 'sample-preview',
      candidateId: 'sample',
      candidateName: 'Sample Candidate',
      attemptId: 'sample',
      testId: attempt.testId,
      module: 'writing',
      status: 'scored',
      writingTask1: '',
      writingTask2: '',
      task1Words: 172,
      task2Words: 284,
      assignedExaminerName: 'Certified Examiner (Sample)',
      overallBand: 7.0,
      overallComment:
        'Strong overall response with clear paragraphing and natural register. Focus on refining complex sentence accuracy in Task 2 to push into Band 7.5+.',
      task1Score: {
        taskResponse: 7,
        coherence: 7,
        lexical: 7,
        grammar: 6,
        band: 7.0,
        feedback: 'All bullet points are addressed clearly with an appropriate polite tone.',
      },
      task2Score: {
        taskResponse: 7,
        coherence: 7,
        lexical: 7,
        grammar: 7,
        band: 7.0,
        feedback: 'Well-developed central position supported by relevant everyday examples.',
      },
      scoredAtIso: new Date().toISOString(),
    }),
    [attempt.testId]
  );
  const availableModules: ModuleType[] = [
    ...(attempt.listening ? (['listening'] as ModuleType[]) : []),
    ...(attempt.reading ? (['reading'] as ModuleType[]) : []),
    ...(hasWriting ? (['writing'] as ModuleType[]) : []),
  ];

  const [selectedModule, setSelectedModule] = useState<ModuleType>(availableModules[0] || 'listening');
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const readingHighlights = attempt.readingHighlights ?? [];
  const [reviewSection, setReviewSection] = useState<number>(1);
  const [reviewQuestion, setReviewQuestion] = useState<number>(1);
  const [jumpPassageId, setJumpPassageId] = useState<string | null>(
    () => attempt.readingHighlights?.[0]?.passageId ?? null
  );
  const [showPassageReview, setShowPassageReview] = useState<boolean>(
    () => (attempt.readingHighlights?.length ?? 0) > 0
  );
  const passageReviewRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const firstHighlightPassage = attempt.readingHighlights?.[0]?.passageId ?? null;
    setReviewSection(1);
    setReviewQuestion(1);
    setJumpPassageId(firstHighlightPassage);
    setShowPassageReview((attempt.readingHighlights?.length ?? 0) > 0);
  }, [attempt.id, attempt.readingHighlights]);

  const activeResult =
    selectedModule === 'listening'
      ? attempt.listening
      : selectedModule === 'reading'
      ? attempt.reading
      : undefined;

  const typeBreakdown = useMemo(
    () => (activeResult ? computeTypeBreakdown(activeResult.results) : []),
    [activeResult]
  );

  const filteredQuestions = useMemo(() => {
    if (!activeResult) return [];
    return activeResult.results.filter((r) => {
      if (filter === 'incorrect') return !r.isCorrect && !r.isUnanswered;
      if (filter === 'correct') return r.isCorrect;
      if (filter === 'unanswered') return r.isUnanswered;
      if (filter === 'flagged') return r.isFlagged;
      return true;
    });
  }, [activeResult, filter]);

  const counts = useMemo(() => {
    if (!activeResult) return { correct: 0, incorrect: 0, unanswered: 0, flagged: 0 };
    return {
      correct: activeResult.results.filter((r) => r.isCorrect).length,
      incorrect: activeResult.results.filter((r) => !r.isCorrect && !r.isUnanswered).length,
      unanswered: activeResult.results.filter((r) => r.isUnanswered).length,
      flagged: activeResult.results.filter((r) => r.isFlagged).length,
    };
  }, [activeResult]);

  return (
    <main className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6 sm:space-y-8">
      {/* Top action strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Overview</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {canEmailReport && onEmailReport && (
            <button
              type="button"
              disabled={emailReportStatus === 'sending'}
              onClick={onEmailReport}
              className="flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              {emailReportStatus === 'sent' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Mail className="w-3.5 h-3.5" />
              )}
              <span>
                {emailReportStatus === 'sending'
                  ? 'Sending...'
                  : emailReportStatus === 'sent'
                  ? 'Sent to email'
                  : 'Email report'}
              </span>
            </button>
          )}

          {onReviewInWorkspace && (
            <button
              type="button"
              onClick={onReviewInWorkspace}
              className="flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
            >
              <span>Review in Test Workspace</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onRetake(attempt.scope)}
            className="flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-[background-color,transform] active:scale-95 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake {attempt.scope === 'full' ? 'Full Exam' : attempt.scope}</span>
          </button>
        </div>
      </div>

      {emailReportStatus === 'error' && emailReportMessage && (
        <p className="text-xs text-rose-700 dark:text-rose-400 -mt-3 sm:-mt-5 text-left sm:text-right" role="alert">
          {emailReportMessage}
        </p>
      )}

      {referralNotice && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-emerald-900 dark:text-emerald-200">
            <Gift className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{referralNotice}</span>
          </p>
          {onOpenReferral && (
            <button
              type="button"
              onClick={onOpenReferral}
              className="px-3 py-1.5 text-xs font-semibold rounded-md bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-colors whitespace-nowrap"
            >
              Claim Free Test
            </button>
          )}
        </div>
      )}

      {/* Band Score Summary */}
      <section className="anim-fade-up bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {getTestInfo(attempt.testId).title} · General Training ·{' '}
              {new Date(attempt.dateIso).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
              Exam Performance Report
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {attempt.overallBand > 0
                ? getBandDescriptor(attempt.overallBand)
                : 'Writing responses saved for self-review against official IELTS band descriptors.'}
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-5 sm:gap-8">
            {attempt.listening && (
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Listening</p>
                <p className="text-2xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {attempt.listening.bandScore.toFixed(1)}
                </p>
                <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {attempt.listening.rawScore}/40 · {formatTime(attempt.listening.timeSpentSeconds)}
                </p>
              </div>
            )}
            {attempt.reading && (
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Reading (GT)</p>
                <p className="text-2xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {attempt.reading.bandScore.toFixed(1)}
                </p>
                <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {attempt.reading.rawScore}/40 · {formatTime(attempt.reading.timeSpentSeconds)}
                </p>
              </div>
            )}
            {writingScoredBand !== null && (
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Writing</p>
                <p className="text-2xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {writingScoredBand.toFixed(1)}
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-400">
                  Examiner scored
                </p>
              </div>
            )}
            <div className="w-full sm:w-auto pt-4 border-t border-slate-200 dark:border-slate-700 sm:pt-0 sm:border-t-0 sm:pl-6 sm:border-l">
              <p className="text-xs font-medium text-[#1e3a5f] dark:text-sky-400">
                {attempt.overallBand > 0
                  ? attempt.scope === 'full'
                    ? 'Overall Band'
                    : 'Module Band'
                  : writingScoredBand !== null
                  ? 'Writing Band'
                  : 'Writing Status'}
              </p>
              <p className="text-3xl sm:text-4xl font-mono font-bold tabular-nums text-[#1e3a5f] dark:text-sky-400">
                {attempt.overallBand > 0
                  ? attempt.overallBand.toFixed(1)
                  : writingScoredBand !== null
                  ? writingScoredBand.toFixed(1)
                  : evaluation?.status === 'claimed'
                  ? 'Reviewing'
                  : evaluation?.status === 'submitted'
                  ? 'Submitted'
                  : 'Saved'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Next Step Card */}
      {recommendedNext && (
        <section className="anim-fade-up stagger-2 bg-white dark:bg-slate-900 border border-[#1e3a5f]/25 dark:border-sky-500/30 rounded-xl p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-5">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#1e3a5f] dark:text-sky-400">
              Recommended next step · {recommendedNext.book}
            </p>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              {bandGap > 0
                ? `${bandGap.toFixed(1)} band away from your ${targetBand.toFixed(1)} target — test yourself on ${recommendedNext.shortTitle}`
                : `Keep your momentum going on ${recommendedNext.shortTitle}`}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              {weakestArea
                ? `Your lowest accuracy in this attempt was ${weakestArea.module} ${weakestArea.type} (${weakestArea.correct}/${weakestArea.total}, ${weakestArea.accuracy}%). Practice an unseen exam to confirm your true band score under real test conditions.`
                : 'Take an unseen full-length exam to track your band score trend and submit Writing for 4-criteria examiner feedback.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto shrink-0">
            <button
              type="button"
              onClick={() => {
                if (recommendedUnlocked) {
                  onStartNextTest?.(recommendedNext.id, 'full');
                } else {
                  onUnlockNextTest?.(recommendedNext.id, 'full');
                }
              }}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-[background-color,transform] active:scale-95 text-center sm:whitespace-nowrap shrink-0"
            >
            {recommendedUnlocked ? (
              <>
                <span>Start {recommendedNext.shortTitle}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>Unlock {recommendedNext.shortTitle} · {formatPrice(priceCents)} CAD</span>
              </>
            )}
            </button>
          </div>
        </section>
      )}

      {/* Module Switcher Tabs if Full Exam */}
      {availableModules.length > 1 && (
        <div className="inline-flex items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800">
          {availableModules.map((mod) => (
            <button
              key={mod}
              type="button"
              onClick={() => {
                setSelectedModule(mod);
                setFilter('all');
              }}
              className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors capitalize whitespace-nowrap shrink-0 ${
                selectedModule === mod
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {mod} review
            </button>
          ))}
        </div>
      )}

      {/* Writing Review */}
      {selectedModule === 'writing' && (
        <div key="writing-review" className="anim-fade-in space-y-6">
          {evaluation ? (
            <div className="space-y-3">
              <EvaluationReportCard evaluation={evaluation} />
              {evaluation.status === 'submitted' && onWithdrawReview && (
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    disabled={submittingReview}
                    onClick={() => onWithdrawReview(evaluation.id)}
                    className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                  >
                    Withdraw from examiner queue
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* AI Checking Option */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300">
                    Instant &amp; Free
                  </span>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Check with AI (Instant Feedback)
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Evaluate Task 1 and Task 2 instantly using Gemini AI against official IELTS 4 assessment criteria with band scoring and actionable feedback.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={aiEvaluating || (!attempt.writingTask1?.trim() && !attempt.writingTask2?.trim())}
                  onClick={onEvaluateWithAi}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 disabled:opacity-50 transition-colors"
                >
                  <span>{aiEvaluating ? 'Evaluating with AI...' : 'Evaluate with AI'}</span>
                </button>
              </div>

              {/* Examiner Review Option ($1.00) */}
              <div className="bg-white dark:bg-slate-900 border border-[#1e3a5f]/30 dark:border-sky-500/40 rounded-xl p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                    Certified Expert · $1.00 CAD
                  </span>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Official Examiner Review
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Submit your responses to a certified IELTS examiner for detailed human band scoring and written feedback ($1.00 CAD one-time review fee).
                  </p>
                </div>
                <button
                  type="button"
                  disabled={submittingReview || (!attempt.writingTask1?.trim() && !attempt.writingTask2?.trim())}
                  onClick={onStartExaminerCheckout || onSubmitForReview}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 disabled:opacity-50 transition-colors"
                >
                  <span>Request Examiner Review ($1.00)</span>
                </button>
              </div>
            </div>
          )}

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Writing Task 1 · Letter
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {countWords(attempt.writingTask1 || '')} words (150+ min)
                </span>
              </div>
              <p className="text-sm font-serif leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                {attempt.writingTask1?.trim() || 'No response submitted for Task 1.'}
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Writing Task 2 · Essay
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {countWords(attempt.writingTask2 || '')} words (250+ min)
                </span>
              </div>
              <p className="text-sm font-serif leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                {attempt.writingTask2?.trim() || 'No response submitted for Task 2.'}
              </p>
            </div>
          </section>
        </div>
      )}

      {/* Reading Passage & Saved Highlights Review */}
      {selectedModule === 'reading' && attempt.reading && (
        <section
          ref={passageReviewRef}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
        >
          <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 min-w-0">
              <Highlighter className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Reading Passage &amp; Highlights
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {readingHighlights.length > 0
                    ? `${readingHighlights.length} ${
                        readingHighlights.length === 1 ? 'highlight' : 'highlights'
                      } saved from this exam — select a snippet below to jump straight to that passage.`
                    : 'No highlights were saved during this exam attempt.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPassageReview((prev) => !prev)}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{showPassageReview ? 'Hide Passage' : 'Review Passage'}</span>
              {showPassageReview ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {showPassageReview && (
            <div className="anim-fade-in">
              {readingHighlights.length > 0 && (
                <div className="px-4 sm:px-5 py-2.5 bg-slate-50/70 dark:bg-slate-950/50 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {readingHighlights.map((h) => {
                    const snippet =
                      h.text.length > 48 ? `${h.text.slice(0, 48).trim()}…` : h.text;
                    const isTarget = jumpPassageId === h.passageId;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setJumpPassageId(h.passageId)}
                        title={h.text}
                        className={`px-2.5 py-1 text-xs font-serif rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                          isTarget
                            ? 'bg-amber-200/90 border-amber-400 text-slate-950 dark:bg-amber-500/30 dark:border-amber-500 dark:text-amber-100'
                            : 'bg-amber-50 border-amber-200 text-amber-950 hover:bg-amber-100 dark:bg-amber-950/40 dark:border-amber-800/70 dark:text-amber-200 dark:hover:bg-amber-900/40'
                        }`}
                      >
                        &ldquo;{snippet}&rdquo;
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="h-[440px] sm:h-[540px] flex flex-col overflow-hidden">
                <PassagePane
                  testId={attempt.testId}
                  activeSection={reviewSection}
                  activeQuestion={reviewQuestion}
                  fontScale="md"
                  notes=""
                  highlights={readingHighlights}
                  readOnly
                  jumpToPassageId={jumpPassageId}
                  onSectionChange={(sec) => {
                    setJumpPassageId(null);
                    setReviewSection(sec);
                  }}
                  onNotesChange={() => {}}
                  onAddHighlight={() => {}}
                  onRemoveHighlight={() => {}}
                  onClearPassageHighlights={() => {}}
                  onSaveWord={onSaveWord}
                />
              </div>
            </div>
          )}
        </section>
      )}

      {/* Breakdown by Question Type */}
      {activeResult && (
        <section key={`${selectedModule}-breakdown`} className="anim-fade-in grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Accuracy by question type
            </h2>
            <div className="space-y-3.5">
              {typeBreakdown.map((item) => (
                <div key={item.type} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{item.type}</span>
                    <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {item.correct}/{item.total} ({item.accuracy}%)
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full anim-bar-grow transition-all duration-300 ${
                        item.accuracy >= 75
                          ? 'bg-emerald-600 dark:bg-emerald-500'
                          : item.accuracy >= 50
                          ? 'bg-amber-500 dark:bg-amber-400'
                          : 'bg-rose-600 dark:bg-rose-500'
                      }`}
                      style={{ width: `${item.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Question-by-question answer review */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 capitalize">
                {selectedModule} answer key &amp; explanations
              </h2>
              <div className="flex flex-wrap items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-md text-xs">
                {(
                  [
                    { id: 'all', label: `All (${activeResult.totalQuestions})` },
                    { id: 'incorrect', label: `Wrong (${counts.incorrect})` },
                    { id: 'unanswered', label: `Blank (${counts.unanswered})` },
                    { id: 'correct', label: `Correct (${counts.correct})` },
                    { id: 'flagged', label: `Flagged (${counts.flagged})` },
                  ] as Array<{ id: ReviewFilter; label: string }>
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-2.5 py-1 rounded font-medium transition-colors whitespace-nowrap shrink-0 ${
                      filter === tab.id
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredQuestions.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                No questions match this filter.
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[640px] overflow-y-auto exam-scroll">
                {filteredQuestions.map((r) => (
                  <div key={r.meta.number} className="p-3.5 sm:p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2 sm:gap-3">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span className="inline-flex items-center justify-center min-w-[26px] h-[24px] px-1 text-xs font-mono font-semibold rounded bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200 tabular-nums shrink-0 mt-0.5">
                          {r.meta.number}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                            {r.meta.prompt}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            <span>{r.meta.sectionLabel} · {r.meta.type}</span>
                            {selectedModule === 'reading' && (
                              <button
                                type="button"
                                onClick={() => {
                                  const sec = r.meta.number <= 14 ? 1 : r.meta.number <= 27 ? 2 : 3;
                                  setJumpPassageId(null);
                                  setReviewSection(sec);
                                  setReviewQuestion(r.meta.number);
                                  setShowPassageReview(true);
                                  passageReviewRef.current?.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start',
                                  });
                                }}
                                className="font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline"
                              >
                                View passage
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 text-xs font-semibold">
                        {r.isFlagged && (
                          <Flag className="w-3.5 h-3.5 text-amber-500" fill="currentColor" aria-label="Flagged" />
                        )}
                        {r.isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-4 h-4" />
                            <span className="hidden min-[380px]:inline">Correct</span>
                          </span>
                        ) : r.isUnanswered ? (
                          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                            <MinusCircle className="w-4 h-4" />
                            <span className="hidden min-[380px]:inline">Blank</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400">
                            <XCircle className="w-4 h-4" />
                            <span className="hidden min-[380px]:inline">Incorrect</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="pl-0 sm:pl-9 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs">
                      <span>
                        <span className="text-slate-500 dark:text-slate-400 mr-1.5">Your answer:</span>
                        <span
                          className={`font-mono font-semibold ${
                            r.isCorrect
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : r.isUnanswered
                              ? 'text-slate-400'
                              : 'text-rose-700 dark:text-rose-400 line-through'
                          }`}
                        >
                          {r.isUnanswered ? '—' : r.userAnswer}
                        </span>
                      </span>
                      <span>
                        <span className="text-slate-500 dark:text-slate-400 mr-1.5">Answer key:</span>
                        <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                          {r.meta.displayAnswer}
                        </span>
                      </span>
                    </div>

                    <p className="pl-0 sm:pl-9 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {r.meta.explanation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  );
};
