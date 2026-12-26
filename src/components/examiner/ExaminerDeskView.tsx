import React, { useCallback, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { ArrowLeft, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { getTestInfo, getWritingTasks } from '../../data/testCatalog';
import {
  calculateOverallWritingBand,
  calculateTaskBand,
  claimEvaluation,
  ExaminerQueueData,
  fetchExaminerQueue,
  publishEvaluationScore,
  releaseEvaluationClaim,
  saveEvaluationDraft,
} from '../../services/evaluationService';
import { EvaluationRecord, UserRole, WritingTaskScore } from '../../types/exam';
import { AdminRolesPanel } from './AdminRolesPanel';
import { DEFAULT_EMPTY_TASK_SCORE, WritingRubricPanel } from './WritingRubricPanel';

interface ExaminerDeskViewProps {
  userUid: string;
  userName: string;
  role: UserRole;
  firebaseUser?: User | null;
  onBackHome: () => void;
}

type DeskSection = 'queue' | 'roles';
type QueueTab = 'unclaimed' | 'myClaims' | 'completed';

export const ExaminerDeskView: React.FC<ExaminerDeskViewProps> = ({
  userUid,
  userName,
  role,
  firebaseUser = null,
  onBackHome,
}) => {
  const isAdmin = role === 'admin';
  const [section, setSection] = useState<DeskSection>('queue');
  const [queueTab, setQueueTab] = useState<QueueTab>('unclaimed');
  const [queue, setQueue] = useState<ExaminerQueueData>({
    unclaimed: [],
    myClaims: [],
    completed: [],
    allForAdmin: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Active grading desk state
  const [activeEval, setActiveEval] = useState<EvaluationRecord | null>(null);
  const [activeTaskTab, setActiveTaskTab] = useState<1 | 2>(1);
  const [mobileDeskPane, setMobileDeskPane] = useState<'essay' | 'rubric'>('essay');
  const [showPrompt, setShowPrompt] = useState(false);
  const [t1Score, setT1Score] = useState<WritingTaskScore>(DEFAULT_EMPTY_TASK_SCORE);
  const [t2Score, setT2Score] = useState<WritingTaskScore>(DEFAULT_EMPTY_TASK_SCORE);
  const [overallComment, setOverallComment] = useState('');
  const [savingScore, setSavingScore] = useState(false);
  const [adminEditingScored, setAdminEditingScored] = useState(false);

  const loadQueue = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchExaminerQueue(userUid, role);
      setQueue(data);
    } catch {
      setError('Unable to load the examiner queue right now.');
    } finally {
      setLoading(false);
    }
  }, [userUid, role]);

  useEffect(() => {
    void loadQueue();
  }, [loadQueue]);

  const openGradingDesk = (item: EvaluationRecord, editScored = false) => {
    setActiveEval(item);
    setActiveTaskTab(1);
    setMobileDeskPane('essay');
    setShowPrompt(false);
    setAdminEditingScored(editScored);
    setT1Score(item.task1Score ?? { ...DEFAULT_EMPTY_TASK_SCORE });
    setT2Score(item.task2Score ?? { ...DEFAULT_EMPTY_TASK_SCORE });
    setOverallComment(item.overallComment ?? '');
    setError(null);
    setToast(null);
  };

  const handleClaim = async (item: EvaluationRecord) => {
    setBusyId(item.id);
    setError(null);
    setToast(null);
    try {
      const claimed = await claimEvaluation(item.id, userUid, userName);
      setToast(`Claimed ${item.candidateName}'s ${getTestInfo(item.testId).shortTitle} Writing submission.`);
      await loadQueue();
      setQueueTab('myClaims');
      openGradingDesk(claimed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to claim this submission.');
      await loadQueue();
    } finally {
      setBusyId(null);
    }
  };

  const handleRelease = async (item: EvaluationRecord) => {
    setBusyId(item.id);
    setError(null);
    setToast(null);
    try {
      await releaseEvaluationClaim(item.id);
      setToast('Submission released back to the shared queue.');
      if (activeEval?.id === item.id) {
        setActiveEval(null);
      }
      await loadQueue();
      setQueueTab('unclaimed');
    } catch {
      setError('Could not release this claim right now.');
    } finally {
      setBusyId(null);
    }
  };

  const t1Complete =
    t1Score.taskResponse > 0 &&
    t1Score.coherence > 0 &&
    t1Score.lexical > 0 &&
    t1Score.grammar > 0;
  const t2Complete =
    t2Score.taskResponse > 0 &&
    t2Score.coherence > 0 &&
    t2Score.lexical > 0 &&
    t2Score.grammar > 0;
  const t1Band = calculateTaskBand(t1Score);
  const t2Band = calculateTaskBand(t2Score);
  const liveOverallBand =
    t1Complete && t2Complete ? calculateOverallWritingBand(t1Band, t2Band) : null;

  const canEditActive =
    activeEval !== null &&
    ((activeEval.status === 'claimed' &&
      (activeEval.assignedExaminerId === userUid || isAdmin)) ||
      (activeEval.status === 'scored' && isAdmin && adminEditingScored));

  const handleSaveDraft = async () => {
    if (!activeEval) return;
    setSavingScore(true);
    setError(null);
    setToast(null);
    try {
      const updated = await saveEvaluationDraft(activeEval.id, {
        task1Score: t1Score,
        task2Score: t2Score,
        overallBand: liveOverallBand ?? 0,
        overallComment,
      });
      setActiveEval(updated);
      setToast('Grading draft saved.');
      await loadQueue();
    } catch {
      setError('Unable to save grading draft.');
    } finally {
      setSavingScore(false);
    }
  };

  const handlePublish = async () => {
    if (!activeEval) return;
    if (!t1Complete || !t2Complete) {
      setError('Score all 4 criteria for both Task 1 and Task 2 before publishing.');
      return;
    }
    setSavingScore(true);
    setError(null);
    setToast(null);
    try {
      const updated = await publishEvaluationScore(activeEval.id, {
        task1Score: t1Score,
        task2Score: t2Score,
        overallBand: calculateOverallWritingBand(t1Band, t2Band),
        overallComment,
      });
      setActiveEval(updated);
      setAdminEditingScored(false);
      setToast(`Evaluation published (Overall Writing Band ${updated.overallBand?.toFixed(1)}).`);
      await loadQueue();
      setQueueTab('completed');
    } catch {
      setError('Unable to publish evaluation right now.');
    } finally {
      setSavingScore(false);
    }
  };

  // --- TWO-ZONE GRADING DESK ---
  if (activeEval) {
    const testInfo = getTestInfo(activeEval.testId);
    const writingPrompts = getWritingTasks(activeEval.testId);
    const activePrompt = activeTaskTab === 1 ? writingPrompts.task1 : writingPrompts.task2;
    const activeEssay = activeTaskTab === 1 ? activeEval.writingTask1 : activeEval.writingTask2;
    const activeWords = activeTaskTab === 1 ? activeEval.task1Words : activeEval.task2Words;
    const isScored = activeEval.status === 'scored';

    return (
      <div className="flex flex-col flex-1 min-h-[calc(100vh-4rem)] bg-[#f6f7f9] dark:bg-slate-950">
        {/* Desk Subheader */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3.5 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0">
            <button
              type="button"
              onClick={() => setActiveEval(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0 min-h-[32px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Queue</span>
            </button>
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {activeEval.candidateName}
              </span>
              <span className="mx-1.5 sm:mx-2">·</span>
              <span>{testInfo.shortTitle} Writing</span>
              <span className="mx-1.5 sm:mx-2">·</span>
              <span
                className={
                  isScored
                    ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                    : 'text-amber-700 dark:text-amber-400 font-semibold'
                }
              >
                {isScored ? 'Scored' : 'Claimed'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">
            {activeEval.status === 'claimed' && (activeEval.assignedExaminerId === userUid || isAdmin) && (
              <>
                <button
                  type="button"
                  disabled={busyId === activeEval.id || savingScore}
                  onClick={() => void handleRelease(activeEval)}
                  className="px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 text-xs font-semibold rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  Release Claim
                </button>
                <button
                  type="button"
                  disabled={savingScore}
                  onClick={() => void handleSaveDraft()}
                  className="px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 text-xs font-semibold rounded-md border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  disabled={savingScore || !t1Complete || !t2Complete}
                  onClick={() => void handlePublish()}
                  className="flex-1 sm:flex-initial px-4 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 text-xs font-semibold rounded-md bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 disabled:opacity-50 whitespace-nowrap shrink-0"
                >
                  {savingScore ? 'Publishing...' : 'Publish Score'}
                </button>
              </>
            )}

            {isScored && isAdmin && !adminEditingScored && (
              <button
                type="button"
                onClick={() => setAdminEditingScored(true)}
                className="w-full sm:w-auto px-3 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 text-xs font-semibold rounded-md border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Edit Score (Admin)
              </button>
            )}
            {isScored && isAdmin && adminEditingScored && (
              <button
                type="button"
                disabled={savingScore || !t1Complete || !t2Complete}
                onClick={() => void handlePublish()}
                className="w-full sm:w-auto px-4 py-2 sm:py-1.5 min-h-[38px] sm:min-h-0 text-xs font-semibold rounded-md bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                {savingScore ? 'Saving...' : 'Update Published Score'}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Essay / Rubric Pane Switcher */}
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3.5 py-2">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMobileDeskPane('essay')}
              className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                mobileDeskPane === 'essay'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Essay · Task {activeTaskTab}
            </button>
            <button
              type="button"
              onClick={() => setMobileDeskPane('rubric')}
              className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 ${
                mobileDeskPane === 'rubric'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <span>Rubric</span>
              {liveOverallBand !== null && (
                <span className="font-mono tabular-nums text-[11px] text-[#1e3a5f] dark:text-sky-400">
                  {liveOverallBand.toFixed(1)}
                </span>
              )}
            </button>
          </div>
        </div>

        {(error || toast) && (
          <div className="px-3.5 sm:px-6 lg:px-8 pt-3">
            {error && (
              <p className="text-xs text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-lg px-4 py-2" role="alert">
                {error}
              </p>
            )}
            {toast && (
              <p className="text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-lg px-4 py-2">
                {toast}
              </p>
            )}
          </div>
        )}

        {/* Two-Zone Split Workspace: 60% Essay Reader / 40% Rubric Deck */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Zone: Candidate Essay & Prompt */}
          <section
            className={`${
              mobileDeskPane === 'essay' ? 'block' : 'hidden'
            } lg:block lg:col-span-7 bg-white dark:bg-slate-900 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 p-4 sm:p-8 space-y-5 overflow-y-auto`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto items-center p-0.5 rounded-md bg-slate-100 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveTaskTab(1)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    activeTaskTab === 1
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <span>Task 1 · Letter</span>
                  <span className="font-mono tabular-nums text-[11px] opacity-80">
                    {activeEval.task1Words}w
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTaskTab(2)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    activeTaskTab === 2
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <span>Task 2 · Essay</span>
                  <span className="font-mono tabular-nums text-[11px] opacity-80">
                    {activeEval.task2Words}w
                  </span>
                </button>
              </div>

              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {activeWords} words ({activeTaskTab === 1 ? '150+' : '250+'} recommended)
              </span>
            </div>

            {/* Collapsible Task Prompt */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => setShowPrompt((prev) => !prev)}
                className="w-full px-4 py-2.5 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                <span>Original Task {activeTaskTab} Prompt · {activePrompt.title}</span>
                {showPrompt ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {showPrompt && (
                <div className="p-4 text-sm font-serif leading-relaxed text-slate-700 dark:text-slate-300 space-y-2 border-t border-slate-200 dark:border-slate-800">
                  <p>{activePrompt.prompt}</p>
                  {activeTaskTab === 1 && writingPrompts.task1.bullets && writingPrompts.task1.bullets.length > 0 && (
                    <ul className="list-disc pl-5 space-y-1">
                      {writingPrompts.task1.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {activeTaskTab === 2 && writingPrompts.task2.questions && writingPrompts.task2.questions.length > 0 && (
                    <ul className="space-y-1 font-semibold text-slate-900 dark:text-slate-100">
                      {writingPrompts.task2.questions.map((q, i) => (
                        <li key={i}>{q}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Candidate Response */}
            <article className="max-w-[72ch] space-y-3">
              <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Candidate Response · Task {activeTaskTab}
              </h2>
              <div className="font-serif text-[15px] leading-7 text-slate-900 dark:text-slate-100 whitespace-pre-wrap">
                {activeEssay.trim() || `No response written for Task ${activeTaskTab}.`}
              </div>
            </article>

            <div className="lg:hidden pt-2">
              <button
                type="button"
                onClick={() => setMobileDeskPane('rubric')}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 text-xs font-semibold"
              >
                Open Task {activeTaskTab} Rubric →
              </button>
            </div>
          </section>

          {/* Right Zone: Rubric & Overall Band Deck */}
          <section
            className={`${
              mobileDeskPane === 'rubric' ? 'block' : 'hidden'
            } lg:block lg:col-span-5 bg-[#f6f7f9] dark:bg-slate-950 p-4 sm:p-7 space-y-5 sm:space-y-6 overflow-y-auto`}
          >
            {/* Live Weighted Overall Calculation */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Weighted Writing Band
                </p>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  T1 ({t1Complete ? t1Band.toFixed(1) : '—'}) · T2 ({t2Complete ? t2Band.toFixed(1) : '—'}) × 2 ÷ 3
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-3xl font-mono font-bold tabular-nums text-[#1e3a5f] dark:text-sky-400">
                  {liveOverallBand !== null ? liveOverallBand.toFixed(1) : '—'}
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              {activeTaskTab === 1 ? (
                <WritingRubricPanel
                  taskNumber={1}
                  score={t1Score}
                  readOnly={!canEditActive}
                  onChange={setT1Score}
                />
              ) : (
                <WritingRubricPanel
                  taskNumber={2}
                  score={t2Score}
                  readOnly={!canEditActive}
                  onChange={setT2Score}
                />
              )}
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
              <label
                htmlFor="overall-examiner-comment"
                className="text-xs font-semibold text-slate-800 dark:text-slate-200 block"
              >
                Overall summary feedback
              </label>
              {canEditActive ? (
                <textarea
                  id="overall-examiner-comment"
                  rows={3}
                  maxLength={4000}
                  value={overallComment}
                  onChange={(e) => setOverallComment(e.target.value)}
                  placeholder="Share overall strengths, key focus areas, and recommended practice before the next attempt..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30"
                />
              ) : (
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                  {overallComment.trim() || 'No overall comment recorded.'}
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    );
  }

  // --- QUEUE & ADMIN ROLES OVERVIEW ---
  const activeRows =
    queueTab === 'unclaimed'
      ? queue.unclaimed
      : queueTab === 'myClaims'
      ? queue.myClaims
      : queue.completed;

  return (
    <main className="max-w-6xl mx-auto w-full px-3.5 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Simulator</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Examiner Desk
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isAdmin ? 'Admin' : 'Examiner'} · Writing evaluations active · Speaking module coming soon
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto">
          {isAdmin && (
            <div className="inline-flex items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 flex-1 sm:flex-initial">
              <button
                type="button"
                onClick={() => setSection('queue')}
                className={`flex-1 sm:flex-initial px-3.5 py-2 sm:py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  section === 'queue'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Evaluation Queue
              </button>
              <button
                type="button"
                onClick={() => setSection('roles')}
                className={`flex-1 sm:flex-initial px-3.5 py-2 sm:py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  section === 'roles'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Admin Roles
              </button>
            </div>
          )}

          {section === 'queue' && (
            <button
              type="button"
              onClick={() => void loadQueue()}
              disabled={loading}
              aria-label="Refresh queue"
              className="p-2.5 sm:p-2 min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {section === 'roles' && isAdmin ? (
        <AdminRolesPanel adminUid={userUid} firebaseUser={firebaseUser} />
      ) : (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="w-full sm:w-auto overflow-x-auto no-scrollbar">
              <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 min-w-full sm:min-w-0">
                {(
                  [
                    { id: 'unclaimed', label: `Unclaimed (${queue.unclaimed.length})` },
                    { id: 'myClaims', label: `My Claims (${queue.myClaims.length})` },
                    { id: 'completed', label: `Completed (${queue.completed.length})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setQueueTab(tab.id)}
                    className={`flex-1 sm:flex-initial px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      queueTab === tab.id
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Writing · 4-criteria IELTS rubric
            </span>
          </div>

          {(error || toast) && (
            <div className="px-5 pt-4 space-y-2">
              {error && (
                <p className="text-xs text-rose-700 dark:text-rose-400" role="alert">
                  {error}
                </p>
              )}
              {toast && (
                <p className="text-xs text-emerald-700 dark:text-emerald-400">
                  {toast}
                </p>
              )}
            </div>
          )}

          {loading ? (
            <div className="p-8 space-y-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-10 rounded-md bg-slate-100 dark:bg-slate-800/60 animate-pulse" />
              ))}
            </div>
          ) : activeRows.length === 0 ? (
            <div className="p-12 text-center space-y-1">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {queueTab === 'unclaimed'
                  ? 'No unclaimed Writing submissions right now.'
                  : queueTab === 'myClaims'
                  ? 'You have no submissions claimed right now.'
                  : 'No completed evaluations yet.'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {queueTab === 'unclaimed'
                  ? 'When candidates submit completed Writing tasks from their Results page, they appear here.'
                  : 'Switch to Unclaimed to pick up the next essay in the shared queue.'}
              </p>
            </div>
          ) : (
            <>
              {/* Mobile Card List */}
              <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
                {activeRows.map((item) => (
                  <div key={item.id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {item.candidateName}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {getTestInfo(item.testId).shortTitle} · Writing
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                        {item.createdAtIso
                          ? new Date(item.createdAtIso).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                            })
                          : '—'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        T1 {item.task1Words}w · T2 {item.task2Words}w
                      </span>
                      {item.status === 'submitted' ? (
                        <span className="font-medium text-slate-600 dark:text-slate-400">Unclaimed</span>
                      ) : item.status === 'claimed' ? (
                        <span className="font-medium text-amber-700 dark:text-amber-400">
                          Claimed{item.assignedExaminerName ? ` · ${item.assignedExaminerName}` : ''}
                        </span>
                      ) : (
                        <span className="font-mono font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                          Scored · {item.overallBand?.toFixed(1) ?? '—'}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-0.5">
                      {item.status === 'submitted' && (
                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() => void handleClaim(item)}
                          className="w-full min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 disabled:opacity-50"
                        >
                          {busyId === item.id ? 'Claiming...' : 'Claim Submission'}
                        </button>
                      )}
                      {item.status === 'claimed' && (
                        <>
                          <button
                            type="button"
                            onClick={() => openGradingDesk(item)}
                            className="flex-1 min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950"
                          >
                            Continue Grading
                          </button>
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={() => void handleRelease(item)}
                            className="min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                          >
                            Release
                          </button>
                        </>
                      )}
                      {item.status === 'scored' && (
                        <button
                          type="button"
                          onClick={() => openGradingDesk(item)}
                          className="w-full min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-[#1e3a5f] dark:text-sky-400"
                        >
                          View Report
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <th className="py-2.5 px-5">Submitted</th>
                      <th className="py-2.5 px-4">Candidate</th>
                      <th className="py-2.5 px-4">Test</th>
                      <th className="py-2.5 px-4">Words</th>
                      <th className="py-2.5 px-4">Status</th>
                      <th className="py-2.5 px-5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                    {activeRows.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="py-3 px-5 font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                          {item.createdAtIso
                            ? new Date(item.createdAtIso).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })
                            : '—'}
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                          {item.candidateName}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {getTestInfo(item.testId).shortTitle} · Writing
                        </td>
                        <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400 whitespace-nowrap">
                          T1 {item.task1Words}w · T2 {item.task2Words}w
                        </td>
                        <td className="py-3 px-4 text-xs font-medium whitespace-nowrap">
                          {item.status === 'submitted' ? (
                            <span className="text-slate-600 dark:text-slate-400">Unclaimed</span>
                          ) : item.status === 'claimed' ? (
                            <span className="text-amber-700 dark:text-amber-400">
                              Claimed{item.assignedExaminerName ? ` · ${item.assignedExaminerName}` : ''}
                            </span>
                          ) : (
                            <span className="text-emerald-700 dark:text-emerald-400 font-mono tabular-nums">
                              Scored · {item.overallBand?.toFixed(1) ?? '—'}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-3">
                            {item.status === 'submitted' && (
                              <button
                                type="button"
                                disabled={busyId === item.id}
                                onClick={() => void handleClaim(item)}
                                className="text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline disabled:opacity-50"
                              >
                                {busyId === item.id ? 'Claiming...' : 'Claim'}
                              </button>
                            )}
                            {item.status === 'claimed' && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => openGradingDesk(item)}
                                  className="text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline"
                                >
                                  Continue Grading
                                </button>
                                <button
                                  type="button"
                                  disabled={busyId === item.id}
                                  onClick={() => void handleRelease(item)}
                                  className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                                >
                                  Release
                                </button>
                              </>
                            )}
                            {item.status === 'scored' && (
                              <button
                                type="button"
                                onClick={() => openGradingDesk(item)}
                                className="text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline"
                              >
                                View Report
                              </button>
                            )}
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
      )}
    </main>
  );
};
