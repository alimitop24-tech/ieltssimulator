import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Layers,
  Lightbulb,
  MessageSquareText,
  NotebookPen,
  Play,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  CAMBRIDGE_SPEAKING_LINKS,
  CambridgeSpeakingExamLink,
  SPEAKING_10_DAY_PLAN,
  SpeakingPlanDay,
  SpeakingPlanProgress,
  TOTAL_SPEAKING_PLAN_TASKS,
  createEmptySpeakingPlan,
  loadLocalSpeakingPlan,
  saveLocalSpeakingPlan,
} from '../../data/speakingPlan';
import { TestId } from '../../types/exam';

const SPEAKING_PHASE_STYLES: Record<SpeakingPlanDay['phase'], string> = {
  'People Themes':
    'text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-950/30 dark:border-amber-800/60',
  'Places & Events':
    'text-[#1e3a5f] bg-sky-50 border-sky-200 dark:text-sky-300 dark:bg-sky-950/30 dark:border-sky-800/60',
  'Objects & Media':
    'text-indigo-700 bg-indigo-50 border-indigo-200 dark:text-indigo-300 dark:bg-indigo-950/30 dark:border-indigo-800/60',
  'Skills & Solutions':
    'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950/30 dark:border-emerald-800/60',
};

const BOOK_GROUPS: Array<CambridgeSpeakingExamLink['book']> = [
  'Cambridge IELTS 14',
  'Cambridge IELTS 15',
  'Cambridge IELTS 16',
  'Cambridge IELTS 17',
];

function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const SpeakingPlanPanel: React.FC = () => {
  const [progress, setProgress] = useState<SpeakingPlanProgress>(() => loadLocalSpeakingPlan());
  const [viewMode, setViewMode] = useState<'focus' | 'all' | 'sheet' | 'exams'>('focus');
  const [confirmReset, setConfirmReset] = useState(false);
  const [expandedExamId, setExpandedExamId] = useState<TestId | null>(null);
  const [timerState, setTimerState] = useState<{
    testId: TestId;
    mode: 'prep' | 'speak';
    secondsLeft: number;
  } | null>(null);

  const dayCompletion = useMemo(() => {
    return SPEAKING_10_DAY_PLAN.map((d) => {
      const doneCount = d.tasks.filter((t) => Boolean(progress.completedTasks[t.id])).length;
      const total = d.tasks.length;
      return {
        day: d.day,
        doneCount,
        total,
        complete: total > 0 && doneCount === total,
      };
    });
  }, [progress.completedTasks]);

  const completedDaysCount = useMemo(
    () => dayCompletion.filter((d) => d.complete).length,
    [dayCompletion]
  );

  const completedTasksCount = useMemo(
    () => dayCompletion.reduce((sum, d) => sum + d.doneCount, 0),
    [dayCompletion]
  );

  const overallPct =
    TOTAL_SPEAKING_PLAN_TASKS > 0
      ? Math.round((completedTasksCount / TOTAL_SPEAKING_PLAN_TASKS) * 100)
      : 0;

  const firstIncompleteDay = useMemo(
    () => dayCompletion.find((d) => !d.complete)?.day ?? 1,
    [dayCompletion]
  );

  const [selectedDayNum, setSelectedDayNum] = useState<number>(firstIncompleteDay);
  const selectedDay = useMemo(
    () => SPEAKING_10_DAY_PLAN.find((d) => d.day === selectedDayNum) ?? SPEAKING_10_DAY_PLAN[0],
    [selectedDayNum]
  );

  const matchingExamsForDay = useMemo(
    () => CAMBRIDGE_SPEAKING_LINKS.filter((item) => item.linkedDays.includes(selectedDay.day)),
    [selectedDay.day]
  );

  const [noteDraft, setNoteDraft] = useState<string>(progress.dayNotes[`day${selectedDayNum}`] ?? '');

  useEffect(() => {
    setNoteDraft(progress.dayNotes[`day${selectedDayNum}`] ?? '');
  }, [selectedDayNum, progress.dayNotes]);

  useEffect(() => {
    if (!timerState || timerState.secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setTimerState((prev) => {
        if (!prev || prev.secondsLeft <= 1) {
          return prev ? { ...prev, secondsLeft: 0 } : null;
        }
        return { ...prev, secondsLeft: prev.secondsLeft - 1 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerState]);

  const updateProgress = (next: SpeakingPlanProgress) => {
    setProgress(next);
    saveLocalSpeakingPlan(next);
  };

  const handleToggleTask = (taskId: string) => {
    const nextTasks = { ...progress.completedTasks };
    if (nextTasks[taskId]) {
      delete nextTasks[taskId];
    } else {
      nextTasks[taskId] = true;
    }
    updateProgress({ ...progress, completedTasks: nextTasks });
  };

  const handleToggleWholeDay = (day: SpeakingPlanDay) => {
    const allDone = day.tasks.every((t) => Boolean(progress.completedTasks[t.id]));
    const nextTasks = { ...progress.completedTasks };
    for (const t of day.tasks) {
      if (allDone) {
        delete nextTasks[t.id];
      } else {
        nextTasks[t.id] = true;
      }
    }
    updateProgress({ ...progress, completedTasks: nextTasks });
  };

  const handleSaveNote = (dayNum: number, raw: string) => {
    const key = `day${dayNum}`;
    const trimmed = raw.slice(0, 1200);
    if ((progress.dayNotes[key] ?? '') === trimmed) return;
    const nextNotes = { ...progress.dayNotes };
    if (trimmed.trim().length === 0) {
      delete nextNotes[key];
    } else {
      nextNotes[key] = trimmed;
    }
    updateProgress({ ...progress, dayNotes: nextNotes });
  };

  const handleReset = () => {
    const empty = createEmptySpeakingPlan();
    updateProgress(empty);
    setNoteDraft('');
    setSelectedDayNum(1);
    setConfirmReset(false);
  };

  const jumpToDay = (dayNum: number) => {
    setSelectedDayNum(dayNum);
    setViewMode('focus');
  };

  const startTimer = (testId: TestId, mode: 'prep' | 'speak') => {
    setExpandedExamId(testId);
    setTimerState({
      testId,
      mode,
      secondsLeft: mode === 'prep' ? 60 : 120,
    });
  };

  const renderExamCard = (exam: CambridgeSpeakingExamLink) => {
    const isExpanded = expandedExamId === exam.testId;
    const activeTimer = timerState && timerState.testId === exam.testId ? timerState : null;
    const primaryDayObj = SPEAKING_10_DAY_PLAN.find((d) => d.day === exam.primaryDay);

    return (
      <article
        key={exam.testId}
        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
      >
        <div className="p-4 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-mono font-bold text-[#1e3a5f] dark:text-sky-400">
                  {exam.shortTitle}
                </span>
                <span className="text-xs text-slate-400">·</span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {exam.book}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                {exam.part2Title}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setExpandedExamId(isExpanded ? null : exam.testId)}
              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <span>{isExpanded ? 'Hide Parts 1–3' : 'Open Parts 1–3'}</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600 dark:text-slate-400">
            <span>
              <strong className="text-slate-700 dark:text-slate-300">P1:</strong> {exam.part1Topic}
            </span>
            <span>·</span>
            <span>
              <strong className="text-slate-700 dark:text-slate-300">P3:</strong> {exam.part3Topic}
            </span>
          </div>

          {/* Linked Master Days */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mr-0.5">
              Best themes:
            </span>
            {exam.linkedDays.map((dayNum) => {
              const info = SPEAKING_10_DAY_PLAN.find((d) => d.day === dayNum);
              const isCurrent = viewMode === 'focus' && dayNum === selectedDayNum;
              return (
                <button
                  key={dayNum}
                  type="button"
                  onClick={() => jumpToDay(dayNum)}
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded border transition-colors ${
                    isCurrent
                      ? 'bg-[#1e3a5f] border-[#1e3a5f] text-white dark:bg-sky-500 dark:border-sky-500 dark:text-slate-950'
                      : dayNum === exam.primaryDay
                      ? 'bg-sky-50 border-sky-200 text-[#1e3a5f] hover:bg-sky-100 dark:bg-sky-950/40 dark:border-sky-800/60 dark:text-sky-300'
                      : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  Day {dayNum}: {info?.shortTitle}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/60 px-3 py-2 leading-relaxed">
            <strong className="text-slate-800 dark:text-slate-200">How to frame it:</strong>{' '}
            {exam.bridgeTip}
          </p>
        </div>

        {isExpanded && (
          <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 p-4 space-y-4">
            {/* Simple 1-min prep / 2-min speak cue timer */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5">
              <div className="flex items-center gap-2 text-xs">
                <Clock className="w-3.5 h-3.5 text-[#1e3a5f] dark:text-sky-400" />
                {activeTimer ? (
                  <span className="font-mono font-bold text-sm text-slate-900 dark:text-slate-100">
                    {activeTimer.mode === 'prep' ? 'Prep' : 'Speak'} · {formatTimer(activeTimer.secondsLeft)}
                    {activeTimer.secondsLeft === 0 ? ' (Done!)' : ''}
                  </span>
                ) : (
                  <span className="text-slate-600 dark:text-slate-400">
                    Practice framing with {primaryDayObj ? `Day ${primaryDayObj.day}` : 'your'} notes
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => startTimer(exam.testId, 'prep')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 text-[11px] font-semibold"
                >
                  <Play className="w-3 h-3" />
                  <span>1:00 Prep</span>
                </button>
                <button
                  type="button"
                  onClick={() => startTimer(exam.testId, 'speak')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[11px] font-semibold"
                >
                  <Play className="w-3 h-3" />
                  <span>2:00 Speak</span>
                </button>
                {activeTimer && (
                  <button
                    type="button"
                    onClick={() => setTimerState(null)}
                    className="px-2 py-1 text-[11px] text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                  >
                    Stop
                  </button>
                )}
              </div>
            </div>

            {/* Part 1 */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Part 1 · {exam.part1Topic}
              </div>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                {exam.part1Questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>

            {/* Part 2 Cue Card */}
            <div className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Part 2 · Cue Card
              </div>
              <p className="font-serif text-sm font-semibold text-slate-900 dark:text-slate-100">
                {exam.part2Title}
              </p>
              <ul className="list-disc pl-4 space-y-0.5 font-serif text-xs text-slate-700 dark:text-slate-300">
                {exam.part2Bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            {/* Part 3 */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Part 3 · {exam.part3Topic}
              </div>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                {exam.part3Questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </article>
    );
  };

  const selectedDayDoneCount = selectedDay.tasks.filter((t) =>
    Boolean(progress.completedTasks[t.id])
  ).length;
  const selectedDayComplete =
    selectedDay.tasks.length > 0 && selectedDayDoneCount === selectedDay.tasks.length;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Progress Summary Card */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4 sm:space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                  {completedDaysCount}/10
                </span>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  days completed
                </span>
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500 tabular-nums">
                  ({completedTasksCount}/{TOTAL_SPEAKING_PLAN_TASKS} tasks)
                </span>
              </div>
              <span className="text-sm font-semibold tabular-nums text-[#1e3a5f] dark:text-sky-400">
                {overallPct}%
              </span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1e3a5f] dark:bg-sky-500 transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#1e3a5f] dark:text-sky-400" />
                Method: <strong className="text-slate-900 dark:text-slate-100">10 Reusable Master Ideas</strong>
              </span>
              <span>
                Linked: <strong className="text-slate-900 dark:text-slate-100">All 16 Cambridge Exams (I14–I17)</strong>
              </span>
              <span>
                Daily habit: <strong className="text-slate-900 dark:text-slate-100">Re-read all sheets before exam</strong>
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                Saved locally on this device
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => {
                setSelectedDayNum(firstIncompleteDay);
                setViewMode('focus');
              }}
              className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors whitespace-nowrap"
            >
              {completedDaysCount === 10 ? 'Review Day 10' : `Resume Day ${firstIncompleteDay}`}
              <ArrowRight className="w-4 h-4" />
            </button>
            {(completedTasksCount > 0 || Object.keys(progress.dayNotes).length > 0) && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 text-xs font-medium rounded-lg text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                title="Reset speaking plan progress"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Inline reset confirmation */}
        {confirmReset && (
          <div className="rounded-lg border border-rose-200 dark:border-rose-800/60 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-medium text-rose-800 dark:text-rose-200">
              Reset all Speaking plan checkmarks and saved notebook ideas?
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-1.5 rounded-md bg-rose-600 hover:bg-rose-700 text-white font-semibold"
              >
                Reset Plan
              </button>
            </div>
          </div>
        )}

        {/* View switcher inside 10-Day Speaking tab */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/70 w-full sm:w-auto overflow-x-auto no-scrollbar">
            {(
              [
                { id: 'focus', label: 'Day-by-Day', short: 'Days' },
                { id: 'all', label: 'All 10 Days', short: 'Overview' },
                { id: 'sheet', label: 'Master Idea Sheet (1–10)', short: 'Idea Sheet' },
                { id: 'exams', label: 'All 16 Exams (I14–I17)', short: '16 Exams' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setViewMode(opt.id)}
                className={`flex-1 sm:flex-none min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  viewMode === opt.id
                    ? 'bg-white dark:bg-slate-900 text-[#1e3a5f] dark:text-sky-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <span className="sm:hidden">{opt.short}</span>
                <span className="hidden sm:inline">{opt.label}</span>
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-500 dark:text-slate-400">
            {Object.keys(progress.dayNotes).length}/10 notebook sheets started
          </span>
        </div>
      </section>

      {viewMode === 'exams' ? (
        <section className="space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400">
              <BookOpen className="w-4 h-4" />
              Cambridge IELTS 14–17 Speaking Bank
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              All 16 Exams Mapped to Your 10-Day Speaking Plan
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              See the Part 1, Part 2, and Part 3 topics for every built-in Cambridge exam and jump straight to the matching Day sheet to practice framing your answer.
            </p>
          </div>

          {BOOK_GROUPS.map((bookName) => {
            const bookExams = CAMBRIDGE_SPEAKING_LINKS.filter((e) => e.book === bookName);
            return (
              <div key={bookName} className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2">
                  {bookName} (Tests 1–4)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {bookExams.map((exam) => renderExamCard(exam))}
                </div>
              </div>
            );
          })}
        </section>
      ) : viewMode === 'sheet' ? (
        <section className="space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400">
              <Layers className="w-4 h-4" />
              Daily Revision Sheet
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              All 10 Cue Card Master Ideas at a Glance
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Read this page once a day until your exam. Your saved notebook draft for each theme appears automatically underneath.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SPEAKING_10_DAY_PLAN.map((d) => {
              const savedNote = progress.dayNotes[`day${d.day}`];
              const dayExams = CAMBRIDGE_SPEAKING_LINKS.filter((e) => e.linkedDays.includes(d.day));
              return (
                <article
                  key={d.day}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">
                          DAY {d.day}
                        </span>
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded border ${
                            SPEAKING_PHASE_STYLES[d.phase]
                          }`}
                        >
                          {d.phase}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {d.shortTitle}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToDay(d.day)}
                      className="text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline shrink-0"
                    >
                      Edit
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {d.cueCardMappings.map((m) => (
                      <span
                        key={m.cueCard}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {m.cueCard}
                      </span>
                    ))}
                  </div>

                  {dayExams.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="text-slate-500 dark:text-slate-400 font-medium">Exams:</span>
                      {dayExams.map((e) => (
                        <button
                          key={e.testId}
                          type="button"
                          onClick={() => {
                            setExpandedExamId(e.testId);
                            setViewMode('exams');
                          }}
                          className="font-mono font-semibold px-1.5 py-0.5 rounded bg-sky-50 dark:bg-sky-950/40 text-[#1e3a5f] dark:text-sky-300 border border-sky-200 dark:border-sky-800/60 hover:underline"
                        >
                          {e.shortTitle}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="rounded-lg border border-slate-200/80 dark:border-slate-700/70 bg-slate-50/70 dark:bg-slate-800/40 p-3 text-xs">
                    <div className="font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Your notebook anchor:
                    </div>
                    {savedNote ? (
                      <p className="text-slate-700 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                        {savedNote}
                      </p>
                    ) : (
                      <p className="italic text-slate-400 dark:text-slate-500">
                        Not written yet — click Edit to save your personal story idea for Day {d.day}.
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : viewMode === 'all' ? (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SPEAKING_10_DAY_PLAN.map((d) => {
            const comp = dayCompletion[d.day - 1];
            const pct = comp.total > 0 ? Math.round((comp.doneCount / comp.total) * 100) : 0;
            const dayExams = CAMBRIDGE_SPEAKING_LINKS.filter((e) => e.linkedDays.includes(d.day));
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => jumpToDay(d.day)}
                className={`text-left rounded-xl border p-4 sm:p-5 space-y-3 transition-colors hover:border-[#1e3a5f]/50 dark:hover:border-sky-400/50 ${
                  comp.complete
                    ? 'border-emerald-200 bg-emerald-50/30 dark:border-emerald-800/60 dark:bg-emerald-950/15'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                        DAY {d.day}
                      </span>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded border ${
                          SPEAKING_PHASE_STYLES[d.phase]
                        }`}
                      >
                        {d.phase}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      {d.themeTitle}
                    </h3>
                  </div>
                  {comp.complete ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                      {comp.doneCount}/{comp.total}
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {d.summary}
                </p>

                {dayExams.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {dayExams.map((e) => (
                      <span
                        key={e.testId}
                        className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      >
                        {e.shortTitle}
                      </span>
                    ))}
                  </div>
                )}

                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      comp.complete
                        ? 'bg-emerald-600 dark:bg-emerald-400'
                        : 'bg-[#1e3a5f] dark:bg-sky-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </section>
      ) : (
        <>
          {/* Day selector strip */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1 -mx-3.5 px-3.5 sm:mx-0 sm:px-0">
            {SPEAKING_10_DAY_PLAN.map((d) => {
              const comp = dayCompletion[d.day - 1];
              const isSelected = d.day === selectedDayNum;
              return (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => setSelectedDayNum(d.day)}
                  className={`snap-start shrink-0 min-w-[104px] sm:min-w-[118px] rounded-xl border px-3 py-2.5 text-left transition-colors ${
                    isSelected
                      ? 'border-[#1e3a5f] bg-[#1e3a5f] text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                      : comp.complete
                      ? 'border-emerald-200 bg-emerald-50/50 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/25 dark:text-emerald-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-mono font-bold">Day {d.day}</span>
                    {comp.complete ? (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${
                          isSelected
                            ? 'text-white dark:text-slate-950'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      />
                    ) : (
                      <span
                        className={`text-[10px] font-mono ${
                          isSelected
                            ? 'text-white/80 dark:text-slate-900/75'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {comp.doneCount}/{comp.total}
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-xs font-semibold truncate mt-0.5 ${
                      isSelected ? 'text-white dark:text-slate-950' : ''
                    }`}
                  >
                    {d.shortTitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Day Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Main column */}
            <div className="lg:col-span-7 space-y-5">
              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#1e3a5f] dark:text-sky-400">
                        DAY {selectedDay.day} OF 10
                      </span>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded border ${
                          SPEAKING_PHASE_STYLES[selectedDay.phase]
                        }`}
                      >
                        {selectedDay.phase}
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {selectedDay.themeTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {selectedDay.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleWholeDay(selectedDay)}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      selectedDayComplete
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{selectedDayComplete ? 'Day Complete' : 'Mark Day Done'}</span>
                  </button>
                </div>

                {/* Cue Cards Covered */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    <MessageSquareText className="w-3.5 h-3.5 text-[#1e3a5f] dark:text-sky-400" />
                    <span>Cue Cards This One Idea Covers ({selectedDay.cueCardMappings.length})</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedDay.cueCardMappings.map((m) => (
                      <div
                        key={m.cueCard}
                        className="rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/40 p-3 space-y-1"
                      >
                        <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {m.cueCard}
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                          {m.angle}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Worked Example */}
                <div className="rounded-lg border border-sky-200/80 dark:border-sky-800/60 bg-sky-50/60 dark:bg-sky-950/25 p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1e3a5f] dark:text-sky-300">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>How to Frame It</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {selectedDay.exampleSnippet}
                  </p>
                </div>

                {/* Combo + Delivery tips */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
                    <div className="font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Idea-Blending Tip</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {selectedDay.comboTip}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
                    <div className="font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                      <span>Exam Tip</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {selectedDay.speakingTip}
                    </p>
                  </div>
                </div>
              </section>

              {/* Matching Cambridge Exams for this Day */}
              {matchingExamsForDay.length > 0 && (
                <section className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>
                        Matching Cambridge Exams for Day {selectedDay.day} ({matchingExamsForDay.length})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setViewMode('exams')}
                      className="text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline"
                    >
                      Browse all 16 tests
                    </button>
                  </div>

                  <div className="space-y-3">
                    {matchingExamsForDay.map((exam) => renderExamCard(exam))}
                  </div>
                </section>
              )}

              {/* Daily Action Checklist */}
              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Day {selectedDay.day} Action Checklist
                  </h3>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {selectedDayDoneCount}/{selectedDay.tasks.length} done
                  </span>
                </div>

                <ul className="space-y-2">
                  {selectedDay.tasks.map((task) => {
                    const checked = Boolean(progress.completedTasks[task.id]);
                    return (
                      <li key={task.id}>
                        <button
                          type="button"
                          onClick={() => handleToggleTask(task.id)}
                          className={`w-full text-left rounded-lg border px-3.5 py-3 flex items-start gap-3 transition-colors ${
                            checked
                              ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-800/60 dark:bg-emerald-950/20'
                              : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/30 dark:hover:bg-slate-800/40'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                              checked
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                          </span>
                          <span
                            className={`flex-1 text-xs sm:text-sm leading-snug ${
                              checked
                                ? 'line-through text-slate-500 dark:text-slate-400'
                                : 'text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {task.label}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 dark:text-slate-500 shrink-0 mt-0.5">
                            <Clock className="w-3 h-3" />
                            {task.duration}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {selectedDay.day < 10 && (
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedDayNum(selectedDay.day + 1)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline"
                    >
                      <span>Continue to Day {selectedDay.day + 1}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </section>
            </div>

            {/* Right column: Notebook checklist & personal idea scratchpad */}
            <div className="lg:col-span-5 space-y-5">
              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400">
                    <NotebookPen className="w-3.5 h-3.5" />
                    <span>Day {selectedDay.day} Idea Notebook</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {selectedDay.masterIdeaPrompt}
                  </p>
                </div>

                <ul className="space-y-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 p-3.5 text-xs text-slate-700 dark:text-slate-300">
                  {selectedDay.noteChecklist.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#1e3a5f] dark:text-sky-400 font-bold mt-0.5">•</span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor={`speaking-plan-note-${selectedDay.day}`}
                      className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Write your reusable idea sheet
                    </label>
                    <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                      {noteDraft.length}/1200
                    </span>
                  </div>
                  <textarea
                    id={`speaking-plan-note-${selectedDay.day}`}
                    rows={7}
                    maxLength={1200}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    onBlur={() => handleSaveNote(selectedDay.day, noteDraft)}
                    placeholder={selectedDay.notePlaceholder}
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 px-3 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 resize-y leading-relaxed"
                  />
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      Auto-saves when you click outside or press Save.
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSaveNote(selectedDay.day, noteDraft)}
                      className="px-3 py-1.5 rounded-md bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 text-xs font-semibold hover:bg-[#162d4b] dark:hover:bg-sky-400 transition-colors"
                    >
                      Save Note
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
