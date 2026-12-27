import React, { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Headphones,
  Library,
  Lightbulb,
  Lock,
  NotebookPen,
  Play,
  RotateCcw,
  Target,
  Unlock,
} from 'lucide-react';
import {
  LISTENING_10_DAY_PLAN,
  LISTENING_PLAN_BOOKS,
  ListeningPlanDay,
  PlanTaskAction,
  TOTAL_PLAN_TASKS,
} from '../../data/listeningPlan';
import { getTestInfo } from '../../data/testCatalog';
import { DrillSet, buildRetryDrillSet, getAllDrillSets } from '../../services/drillCatalog';
import { FREE_TEST_IDS, formatPrice } from '../../services/paymentService';
import { StudyPlanProgress } from '../../services/studyPlanService';
import {
  DrillMode,
  DrillRecord,
  ExamAttempt,
  ExamScope,
  FontScale,
  QuestionTypeCategory,
  SaveDrillPayload,
  SaveVocabularyPayload,
  TestId,
} from '../../types/exam';
import { getListeningBand } from '../../utils/scoring';
import {
  appendNoteLineWithinLimit,
  formatListeningMockMistakeNote,
} from '../../services/drillAnalysisService';
import { DrillRunner } from '../drills/DrillRunner';
import { ReadingPlanPanel } from './ReadingPlanPanel';
import { SpeakingPlanPanel } from './SpeakingPlanPanel';

interface StudyPlanViewProps {
  isSignedIn: boolean;
  user?: User | null;
  fontScale: FontScale;
  unlockedTestIds: Set<TestId>;
  priceCents: number;
  progress: StudyPlanProgress;
  loading: boolean;
  error: string | null;
  readingProgress: StudyPlanProgress;
  readingError: string | null;
  attempts: ExamAttempt[];
  drillHistory: DrillRecord[];
  onUpdateProgress: (next: StudyPlanProgress) => void;
  onResetProgress: () => void;
  onUpdateReadingProgress: (next: StudyPlanProgress) => void;
  onResetReadingProgress: () => void;
  onStartListeningTest: (testId: TestId, planDayNumber?: number) => void;
  onStartReadingTest: (testId: TestId, planDayNumber?: number) => void;
  onSaveDrill: (payload: SaveDrillPayload) => Promise<void>;
  onSaveWord?: (payload: SaveVocabularyPayload) => Promise<'saved' | 'exists' | 'error'>;
  onSignInRequest?: () => void;
  onUnlockTest: (testId: TestId, scope: ExamScope) => void;
  onOpenVocabulary: () => void;
}

type PlanSubTab = 'listening_10_day' | 'reading_10_day' | 'speaking_10_day';

const PHASE_STYLES: Record<ListeningPlanDay['phase'], string> = {
  Assessment:
    'text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-950/30 dark:border-amber-800/60',
  'Section Mastery':
    'text-[#1e3a5f] bg-sky-50 border-sky-200 dark:text-sky-300 dark:bg-sky-950/30 dark:border-sky-800/60',
  'Targeted Review':
    'text-indigo-700 bg-indigo-50 border-indigo-200 dark:text-indigo-300 dark:bg-indigo-950/30 dark:border-indigo-800/60',
  'Exam Simulation':
    'text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950/30 dark:border-emerald-800/60',
};

function shortQuestionType(qType: QuestionTypeCategory): string {
  switch (qType) {
    case 'Note Completion':
      return 'Notes';
    case 'Table Completion':
      return 'Table';
    case 'Sentence Completion':
      return 'Sentences';
    case 'Multiple Choice':
      return 'MCQ';
    case 'Map Labelling':
      return 'Map';
    case 'Choose Two':
      return 'Choose 2';
    case 'Matching':
      return 'Matching';
    case 'Summary Completion':
      return 'Summary';
    default:
      return qType;
  }
}

export const StudyPlanView: React.FC<StudyPlanViewProps> = ({
  isSignedIn,
  user = null,
  fontScale,
  unlockedTestIds,
  priceCents,
  progress,
  loading,
  error,
  readingProgress,
  readingError,
  attempts,
  drillHistory,
  onUpdateProgress,
  onResetProgress,
  onUpdateReadingProgress,
  onResetReadingProgress,
  onStartListeningTest,
  onStartReadingTest,
  onSaveDrill,
  onSaveWord,
  onSignInRequest,
  onUnlockTest,
  onOpenVocabulary,
}) => {
  const [subTab, setSubTab] = useState<PlanSubTab>('listening_10_day');
  const [readingDrillActive, setReadingDrillActive] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [activeDrill, setActiveDrill] = useState<{
    set: DrillSet;
    mode: DrillMode;
    dayNum: number;
  } | null>(null);
  const [expandedBookCard, setExpandedBookCard] = useState<{
    testId: TestId;
    part: 1 | 2 | 3 | 4;
  } | null>(null);

  const allListeningDrills = useMemo(
    () => getAllDrillSets().filter((s) => s.module === 'listening'),
    []
  );

  const drillsByTestAndPart = useMemo(() => {
    const map = new Map<string, DrillSet[]>();
    for (const s of allListeningDrills) {
      const key = `${s.testId}::${s.part}`;
      const list = map.get(key) ?? [];
      list.push(s);
      map.set(key, list);
    }
    return map;
  }, [allListeningDrills]);

  const completedDrillKeys = useMemo(() => {
    const set = new Set<string>();
    for (const r of drillHistory) {
      if (r.module === 'listening') set.add(r.drillKey);
    }
    return set;
  }, [drillHistory]);

  const completedListeningTests = useMemo(() => {
    const set = new Set<TestId>();
    for (const a of attempts) {
      if (a.listening !== undefined) set.add(a.testId);
    }
    return set;
  }, [attempts]);

  const isTestUnlocked = (testId: TestId) =>
    FREE_TEST_IDS.has(testId) || unlockedTestIds.has(testId);

  const dayCompletion = useMemo(() => {
    return LISTENING_10_DAY_PLAN.map((d) => {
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
    TOTAL_PLAN_TASKS > 0 ? Math.round((completedTasksCount / TOTAL_PLAN_TASKS) * 100) : 0;

  const firstIncompleteDay = useMemo(() => {
    return dayCompletion.find((d) => !d.complete)?.day ?? 1;
  }, [dayCompletion]);

  const [selectedDayNum, setSelectedDayNum] = useState<number>(firstIncompleteDay);
  const [viewMode, setViewMode] = useState<'focus' | 'all' | 'materials'>('focus');

  const dayKey = `day${selectedDayNum}`;
  const [noteDraft, setNoteDraft] = useState<string>(progress.dayNotes[dayKey] ?? '');
  const [scoreDraft1, setScoreDraft1] = useState<string>(
    progress.day1Score !== undefined ? String(progress.day1Score) : ''
  );
  const [scoreDraft6, setScoreDraft6] = useState<string>(
    progress.day6Score !== undefined ? String(progress.day6Score) : ''
  );

  useEffect(() => {
    setNoteDraft(progress.dayNotes[`day${selectedDayNum}`] ?? '');
  }, [selectedDayNum, progress.dayNotes]);

  useEffect(() => {
    setScoreDraft1(progress.day1Score !== undefined ? String(progress.day1Score) : '');
  }, [progress.day1Score]);

  useEffect(() => {
    setScoreDraft6(progress.day6Score !== undefined ? String(progress.day6Score) : '');
  }, [progress.day6Score]);

  const selectedDay = useMemo(
    () => LISTENING_10_DAY_PLAN.find((d) => d.day === selectedDayNum) ?? LISTENING_10_DAY_PLAN[0],
    [selectedDayNum]
  );

  const latestListeningAttempt = useMemo(
    () => attempts.find((a) => a.listening !== undefined),
    [attempts]
  );

  const handleToggleTask = (taskId: string) => {
    const nextTasks = { ...progress.completedTasks };
    if (nextTasks[taskId]) {
      delete nextTasks[taskId];
    } else {
      nextTasks[taskId] = true;
    }
    onUpdateProgress({
      ...progress,
      completedTasks: nextTasks,
    });
  };

  const handleToggleWholeDay = (day: ListeningPlanDay) => {
    const allDone = day.tasks.every((t) => Boolean(progress.completedTasks[t.id]));
    const nextTasks = { ...progress.completedTasks };
    for (const t of day.tasks) {
      if (allDone) {
        delete nextTasks[t.id];
      } else {
        nextTasks[t.id] = true;
      }
    }
    onUpdateProgress({
      ...progress,
      completedTasks: nextTasks,
    });
  };

  const handleSaveNote = (targetDayNum: number, rawValue: string) => {
    const key = `day${targetDayNum}`;
    const trimmed = rawValue.slice(0, 1200);
    const current = progress.dayNotes[key] ?? '';
    if (trimmed === current) return;
    const nextNotes = { ...progress.dayNotes };
    if (trimmed.trim().length === 0) {
      delete nextNotes[key];
    } else {
      nextNotes[key] = trimmed;
    }
    onUpdateProgress({
      ...progress,
      dayNotes: nextNotes,
    });
  };

  const handleSaveScore = (field: 'day1Score' | 'day6Score', rawValue: string) => {
    const trimmed = rawValue.trim();
    if (!trimmed) {
      if (progress[field] === undefined) return;
      const next = { ...progress };
      delete next[field];
      onUpdateProgress(next);
      return;
    }
    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.max(0, Math.min(40, Math.round(parsed)));
    if (progress[field] === clamped) return;
    onUpdateProgress({
      ...progress,
      [field]: clamped,
    });
  };

  const handleSelectWeakPart = (part: 1 | 2 | 3 | 4) => {
    if (progress.weakestPart === part) return;
    onUpdateProgress({
      ...progress,
      weakestPart: part,
    });
  };

  const handleLaunchMatchingListeningDrill = (questionType?: QuestionTypeCategory | null) => {
    const partFilter = selectedDay.day === 7 ? weakPart : selectedDay.targetPart;
    const pool = allListeningDrills.filter((d) => {
      if (questionType && d.questionType !== questionType) return false;
      if (!questionType && partFilter && d.part !== partFilter) return false;
      return true;
    });
    const fallbackPool = pool.length > 0 ? pool : allListeningDrills;
    const target =
      fallbackPool.find((d) => !completedDrillKeys.has(d.drillKey) && isTestUnlocked(d.testId)) ??
      fallbackPool.find((d) => isTestUnlocked(d.testId)) ??
      fallbackPool[0];
    if (!target) return;
    if (!isTestUnlocked(target.testId)) {
      onUnlockTest(target.testId, 'listening');
      return;
    }
    setActiveDrill({ set: target, mode: 'standard', dayNum: selectedDayNum });
  };

  const handleRunAction = (action: PlanTaskAction) => {
    if (action.kind === 'start_listening_mock') {
      onStartListeningTest(action.testId ?? 'test1', selectedDayNum);
      return;
    }
    if (action.kind === 'open_vocabulary') {
      onOpenVocabulary();
      return;
    }
    handleLaunchMatchingListeningDrill(action.questionType ?? null);
  };

  const handleLaunchPlanDrill = (drillKey: string, dayNum = selectedDayNum) => {
    const match = allListeningDrills.find((s) => s.drillKey === drillKey);
    if (!match) return;
    if (!isTestUnlocked(match.testId)) {
      onUnlockTest(match.testId, 'listening');
      return;
    }
    setActiveDrill({ set: match, mode: 'standard', dayNum });
  };

  const handleAppendTakeawayToDayNote = (dayNum: number, snippet: string) => {
    const key = `day${dayNum}`;
    const existing = progress.dayNotes[key] ?? '';
    const combined = appendNoteLineWithinLimit(existing, snippet, 1200);
    if (combined === existing) return;
    handleSaveNote(dayNum, combined);
    if (dayNum === selectedDayNum) {
      setNoteDraft(combined);
    }
  };

  const importableMockAttempt = useMemo(() => {
    const assigned = new Set<TestId>(selectedDay.assignedMocks?.map((m) => m.testId) ?? []);
    const listeningAttempts = attempts.filter(
      (a) => a.listening && a.listening.results.some((r) => !r.isCorrect)
    );
    if (assigned.size > 0) {
      const matching = listeningAttempts.find((a) => assigned.has(a.testId));
      if (matching) return matching;
    }
    return listeningAttempts[0] ?? null;
  }, [attempts, selectedDay.assignedMocks]);

  const handleImportMockMistakes = () => {
    if (!importableMockAttempt?.listening) return;
    const line = formatListeningMockMistakeNote({
      shortTitle: getTestInfo(importableMockAttempt.testId).shortTitle,
      rawScore: importableMockAttempt.listening.rawScore,
      totalQuestions: importableMockAttempt.listening.totalQuestions,
      results: importableMockAttempt.listening.results,
    });
    if (line) {
      handleAppendTakeawayToDayNote(selectedDay.day, line);
    }
  };

  const handlePartQuickClick = (testId: TestId, part: 1 | 2 | 3 | 4) => {
    if (!isTestUnlocked(testId)) {
      onUnlockTest(testId, 'listening');
      return;
    }
    const sets = drillsByTestAndPart.get(`${testId}::${part}`) ?? [];
    if (sets.length === 1) {
      handleLaunchPlanDrill(sets[0].drillKey, selectedDayNum);
      return;
    }
    setExpandedBookCard((prev) =>
      prev && prev.testId === testId && prev.part === part ? null : { testId, part }
    );
  };

  const renderActionIcon = (kind: PlanTaskAction['kind']) => {
    if (kind === 'start_listening_mock') return <Play className="w-3.5 h-3.5" />;
    if (kind === 'open_vocabulary') return <BookOpen className="w-3.5 h-3.5" />;
    return <Headphones className="w-3.5 h-3.5" />;
  };

  const weakPart = progress.weakestPart ?? 3;
  const day1Band = progress.day1Score !== undefined ? getListeningBand(progress.day1Score) : null;
  const day6Band = progress.day6Score !== undefined ? getListeningBand(progress.day6Score) : null;
  const scoreDelta =
    progress.day1Score !== undefined && progress.day6Score !== undefined
      ? progress.day6Score - progress.day1Score
      : null;

  const getDynamicTaskLabel = (dayNum: number, taskId: string, fallback: string) => {
    if (dayNum === 7 && taskId === 'd7_extra_1') {
      return `Extra Section ${weakPart} drill #1 (IELTS 15 Test 1)`;
    }
    if (dayNum === 7 && taskId === 'd7_extra_2') {
      return `Extra Section ${weakPart} drill #2 (IELTS 15 Test 2)`;
    }
    return fallback;
  };

  const activeSectionPart: 1 | 2 | 3 | 4 | undefined =
    selectedDay.day === 7 ? weakPart : selectedDay.targetPart;

  const renderMaterialsLibrary = () => (
    <section
      id="plan-materials-pack"
      className="space-y-6 pt-2"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400">
            <Library className="w-4 h-4" />
            Required Practice Materials
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Cambridge IELTS 14, 16 &amp; 15 GT Listening Pack
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            All 12 built-in Cambridge listening tests organized by book. Launch any full mock or jump directly into Section 1–4 drills.
          </p>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
          {
            LISTENING_PLAN_BOOKS.flatMap((b) => b.tests).filter((t) => isTestUnlocked(t.testId))
              .length
          }
          /12 unlocked
        </span>
      </div>

      <div className="space-y-6">
        {LISTENING_PLAN_BOOKS.map((group) => {
          const unlockedCount = group.tests.filter((t) => isTestUnlocked(t.testId)).length;
          return (
            <div
              key={group.book}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {group.shortLabel}
                    </h3>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded border ${
                        group.tag === 'Core'
                          ? 'bg-sky-50 text-[#1e3a5f] border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800/60'
                          : 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {group.tag === 'Core' ? 'Core Pack' : 'Added Practice'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{group.roleSummary}</p>
                </div>
                <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                  {unlockedCount}/{group.tests.length} unlocked
                </span>
              </div>

              <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.tests.map(({ testId, dayTags }) => {
                  const info = getTestInfo(testId);
                  const unlocked = isTestUnlocked(testId);
                  const isFree = FREE_TEST_IDS.has(testId);
                  const mockDone = completedListeningTests.has(testId);
                  const expandedForThisTest =
                    expandedBookCard && expandedBookCard.testId === testId
                      ? expandedBookCard.part
                      : null;
                  const expandedDrills =
                    expandedForThisTest !== null
                      ? drillsByTestAndPart.get(`${testId}::${expandedForThisTest}`) ?? []
                      : [];

                  return (
                    <div
                      key={testId}
                      className={`rounded-lg border p-4 flex flex-col justify-between gap-3.5 transition-colors ${
                        mockDone
                          ? 'border-emerald-200 bg-emerald-50/25 dark:border-emerald-800/60 dark:bg-emerald-950/15'
                          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/40'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                                {info.shortTitle}
                              </span>
                              <span className="text-xs text-slate-400">·</span>
                              <span className="text-xs font-medium text-slate-600 dark:text-slate-300 truncate">
                                {info.title.replace(/^Cambridge IELTS \d+ GT · /, '')}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {dayTags.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                                >
                                  {tag}
                                </span>
                              ))}
                              {mockDone && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300">
                                  <CheckCircle2 className="w-2.5 h-2.5" />
                                  Attempted
                                </span>
                              )}
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded border shrink-0 ${
                              isFree
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60'
                                : unlocked
                                ? 'bg-sky-50 text-[#1e3a5f] border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800/60'
                                : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
                            }`}
                          >
                            {isFree ? (
                              'FREE'
                            ) : unlocked ? (
                              <>
                                <Unlock className="w-2.5 h-2.5" />
                                Unlocked
                              </>
                            ) : (
                              <>
                                <Lock className="w-2.5 h-2.5" />
                                {formatPrice(priceCents)}
                              </>
                            )}
                          </span>
                        </div>

                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {info.listeningTopics}
                        </p>
                      </div>

                      <div className="space-y-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800/80">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1">
                            {([1, 2, 3, 4] as const).map((part) => {
                              const sets = drillsByTestAndPart.get(`${testId}::${part}`) ?? [];
                              const allPartDone =
                                sets.length > 0 &&
                                sets.every((s) => completedDrillKeys.has(s.drillKey));
                              const isExpanded = expandedForThisTest === part;
                              return (
                                <button
                                  key={part}
                                  type="button"
                                  disabled={sets.length === 0}
                                  onClick={() => handlePartQuickClick(testId, part)}
                                  title={
                                    sets.length > 1
                                      ? `Choose Part ${part} drills (${sets.map((s) => s.questionType).join(', ')})`
                                      : `Practice Part ${part}`
                                  }
                                  className={`px-2 py-1 text-[11px] font-mono font-semibold rounded border transition-colors inline-flex items-center gap-0.5 disabled:opacity-40 ${
                                    isExpanded
                                      ? 'border-[#1e3a5f] bg-[#1e3a5f] text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                                      : allPartDone
                                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:border-[#1e3a5f]/50 dark:hover:border-sky-400/50'
                                  }`}
                                >
                                  S{part}
                                  {allPartDone && <Check className="w-2.5 h-2.5" />}
                                </button>
                              );
                            })}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              unlocked
                                ? onStartListeningTest(testId, selectedDayNum)
                                : onUnlockTest(testId, 'listening')
                            }
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                              unlocked
                                ? 'bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400'
                                : 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            {unlocked ? (
                              <>
                                <Play className="w-3 h-3" />
                                Full Mock
                              </>
                            ) : (
                              <>
                                <Lock className="w-3 h-3" />
                                Unlock
                              </>
                            )}
                          </button>
                        </div>

                        {expandedDrills.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {expandedDrills.map((s) => {
                              const done = completedDrillKeys.has(s.drillKey);
                              return (
                                <button
                                  key={s.drillKey}
                                  type="button"
                                  onClick={() => handleLaunchPlanDrill(s.drillKey, selectedDayNum)}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded border transition-colors ${
                                    done
                                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300'
                                      : 'border-sky-200 bg-sky-50/70 text-[#1e3a5f] dark:border-sky-800/60 dark:bg-sky-950/30 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/40'
                                  }`}
                                >
                                  <Headphones className="w-3 h-3" />
                                  Part {s.part}: {shortQuestionType(s.questionType)}
                                  {done && <Check className="w-3 h-3" />}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  if (activeDrill) {
    const hasNext = allListeningDrills.some(
      (s) =>
        s.questionType === activeDrill.set.questionType &&
        s.drillKey !== activeDrill.set.drillKey &&
        isTestUnlocked(s.testId)
    );
    return (
      <DrillRunner
        drillSet={activeDrill.set}
        mode={activeDrill.mode}
        timed={true}
        fontScale={fontScale}
        user={user}
        origin="plan"
        planDayNumber={activeDrill.dayNum}
        onSaveTakeawayToPlan={handleAppendTakeawayToDayNote}
        onSignInRequest={onSignInRequest}
        onSaveWord={onSaveWord}
        onComplete={onSaveDrill}
        onRetryMissed={(missedNums) => {
          const retrySet = buildRetryDrillSet(activeDrill.set, missedNums);
          setActiveDrill({ set: retrySet, mode: 'retry_missed', dayNum: activeDrill.dayNum });
        }}
        onNextDrill={
          hasNext
            ? () => {
                const next = allListeningDrills.find(
                  (s) =>
                    s.questionType === activeDrill.set.questionType &&
                    s.drillKey !== activeDrill.set.drillKey &&
                    isTestUnlocked(s.testId)
                );
                if (next) {
                  setActiveDrill({ set: next, mode: 'standard', dayNum: activeDrill.dayNum });
                } else {
                  setActiveDrill(null);
                }
              }
            : undefined
        }
        onExit={() => setActiveDrill(null)}
      />
    );
  }

  const isReadingDrillFullScreen = subTab === 'reading_10_day' && readingDrillActive;

  return (
    <div
      className={
        isReadingDrillFullScreen
          ? 'w-full flex-1 flex flex-col'
          : 'max-w-6xl mx-auto w-full px-3.5 sm:px-6 py-5 sm:py-8 space-y-5 sm:space-y-6'
      }
    >
      {/* Header (hidden when a Reading drill runner is active full-screen) */}
      {!isReadingDrillFullScreen && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4 sm:pb-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-400">
              <CalendarDays className="w-4 h-4" />
              Study Plan
            </div>
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {subTab === 'listening_10_day'
                ? '10-Day IELTS Listening Plan'
                : subTab === 'reading_10_day'
                ? '10-Day IELTS Reading Plan'
                : '10-Day IELTS Speaking Plan'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              {subTab === 'listening_10_day'
                ? 'Step-by-step Band 8 roadmap paired with Cambridge IELTS 14 GT, 16 GT, and 15 GT practice material—section mastery, error analysis, and timed double mocks.'
                : subTab === 'reading_10_day'
                ? 'Question-type mastery (Days 1–6), six timed 60-minute mocks (Days 7–9), final revision (Day 10), and daily synonym focus across Cambridge 15, 16 & 14 GT.'
                : '10 reusable Part 2 cue-card master themes—prepare one notebook sheet per day so you can frame almost any exam cue card quickly and speak with confidence.'}
            </p>
          </div>

          {/* Sub-tab switcher */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full sm:w-auto self-start overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setSubTab('listening_10_day')}
              className={`flex-1 sm:flex-none min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                subTab === 'listening_10_day'
                  ? 'bg-white dark:bg-slate-800 text-[#1e3a5f] dark:text-sky-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              10-Day Listening
            </button>
            <button
              type="button"
              onClick={() => setSubTab('reading_10_day')}
              className={`flex-1 sm:flex-none min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                subTab === 'reading_10_day'
                  ? 'bg-white dark:bg-slate-800 text-[#1e3a5f] dark:text-sky-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              10-Day Reading
            </button>
            <button
              type="button"
              onClick={() => setSubTab('speaking_10_day')}
              className={`flex-1 sm:flex-none min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                subTab === 'speaking_10_day'
                  ? 'bg-white dark:bg-slate-800 text-[#1e3a5f] dark:text-sky-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              10-Day Speaking
            </button>
          </div>
        </div>
      )}

      {subTab === 'speaking_10_day' ? (
        <SpeakingPlanPanel />
      ) : subTab === 'reading_10_day' ? (
        <ReadingPlanPanel
          isSignedIn={isSignedIn}
          user={user}
          fontScale={fontScale}
          unlockedTestIds={unlockedTestIds}
          priceCents={priceCents}
          progress={readingProgress}
          loading={loading}
          error={readingError}
          attempts={attempts}
          drillHistory={drillHistory}
          onUpdateProgress={onUpdateReadingProgress}
          onResetProgress={onResetReadingProgress}
          onStartReadingTest={onStartReadingTest}
          onSaveDrill={onSaveDrill}
          onSaveWord={onSaveWord}
          onSignInRequest={onSignInRequest}
          onUnlockTest={onUnlockTest}
          onOpenVocabulary={onOpenVocabulary}
          onActiveDrillChange={setReadingDrillActive}
        />
      ) : (
        <>
          {error && (
            <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-xs text-rose-800 dark:text-rose-200">
              {error}
            </div>
          )}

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
                  ({completedTasksCount}/{TOTAL_PLAN_TASKS} tasks)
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
                Target: <strong className="text-slate-900 dark:text-slate-100">Band 8.0</strong>
              </span>
              <span>
                Pack: <strong className="text-slate-900 dark:text-slate-100">Cambridge 14, 16 &amp; 15 GT (12 Tests)</strong>
              </span>
              <span>
                Daily habit: <strong className="text-slate-900 dark:text-slate-100">Vocabulary + Error Analysis</strong>
              </span>
              {!isSignedIn && (
                <span className="text-amber-700 dark:text-amber-400">
                  Saved on this device (sign in to sync across devices)
                </span>
              )}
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
            {completedTasksCount > 0 && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 text-xs font-medium rounded-lg text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                title="Reset plan progress"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* View switcher inside 10-Day Listening tab */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/70 w-full sm:w-auto overflow-x-auto no-scrollbar">
            {(
              [
                { id: 'focus', label: 'Day-by-Day', short: 'Days' },
                { id: 'all', label: 'All 10 Days', short: 'Overview' },
                { id: 'materials', label: 'Cambridge 14, 16 & 15 Pack', short: '12-Test Pack' },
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

          {(day1Band !== null || day6Band !== null) && (
            <div className="flex flex-wrap items-center gap-5 text-xs">
              {day1Band !== null && (
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Day 1: </span>
                  <strong className="font-mono text-slate-900 dark:text-slate-100">
                    {progress.day1Score}/40 ({day1Band.toFixed(1)})
                  </strong>
                </div>
              )}
              {day6Band !== null && (
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Day 6: </span>
                  <strong className="font-mono text-slate-900 dark:text-slate-100">
                    {progress.day6Score}/40 ({day6Band.toFixed(1)})
                  </strong>
                </div>
              )}
              {scoreDelta !== null && (
                <strong
                  className={`font-mono ${
                    scoreDelta > 0
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : scoreDelta < 0
                      ? 'text-rose-700 dark:text-rose-400'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {scoreDelta > 0 ? `+${scoreDelta}` : scoreDelta} marks
                </strong>
              )}
            </div>
          )}
        </div>
      </section>

      {loading ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
          Loading your 10-day plan progress...
        </div>
      ) : viewMode === 'materials' ? (
        renderMaterialsLibrary()
      ) : viewMode === 'focus' ? (
        <>
          {/* Day selector strip */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1 -mx-3.5 px-3.5 sm:mx-0 sm:px-0">
            {LISTENING_10_DAY_PLAN.map((d) => {
              const info = dayCompletion.find((c) => c.day === d.day);
              const isSelected = selectedDayNum === d.day;
              const isComplete = Boolean(info?.complete);
              return (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => setSelectedDayNum(d.day)}
                  className={`shrink-0 snap-start px-3 sm:px-3.5 py-2.5 rounded-lg border text-left transition-colors min-w-[82px] sm:min-w-[96px] ${
                    isSelected
                      ? 'border-[#1e3a5f] bg-[#1e3a5f] text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                      : isComplete
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-200 hover:border-emerald-300'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tabular-nums">Day {d.day}</span>
                    {isComplete && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${
                          isSelected
                            ? 'text-white dark:text-slate-950'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      />
                    )}
                  </div>
                  <div
                    className={`text-[11px] font-mono tabular-nums mt-0.5 ${
                      isSelected ? 'opacity-85' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {info?.doneCount ?? 0}/{info?.total ?? d.tasks.length}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Day Detail Card */}
          <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                    Day {selectedDay.day} of 10
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded border ${PHASE_STYLES[selectedDay.phase]}`}
                  >
                    {selectedDay.phase}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedDay.estimatedMinutes}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {selectedDay.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                  {selectedDay.goal}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleToggleWholeDay(selectedDay)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  selectedDay.tasks.every((t) => Boolean(progress.completedTasks[t.id]))
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                {selectedDay.tasks.every((t) => Boolean(progress.completedTasks[t.id]))
                  ? 'Day Completed'
                  : 'Mark Day Complete'}
              </button>
            </div>

            <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left column: Assigned Practice Material + Checklist */}
              <div className="lg:col-span-7 space-y-5">
                {/* Day 7 personalized weak-section banner */}
                {selectedDay.day === 7 && (
                  <div className="rounded-lg border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/30 px-4 py-3 text-xs text-indigo-900 dark:text-indigo-200 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      Tailored from Day 6: add <strong>2 extra Section {weakPart}</strong> sets today alongside your full mock test.
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedDayNum(6)}
                      className="font-semibold underline underline-offset-2 hover:opacity-80"
                    >
                      Change on Day 6
                    </button>
                  </div>
                )}

                {/* Assigned Practice Material for THIS Day */}
                {(selectedDay.assignedMocks?.length || selectedDay.assignedSectionTests?.length) && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Assigned Practice Material
                    </h3>

                    {selectedDay.assignedMocks && selectedDay.assignedMocks.length > 0 && (
                      <div className="space-y-2">
                        {selectedDay.assignedMocks.map((mock) => {
                          const info = getTestInfo(mock.testId);
                          const unlocked = isTestUnlocked(mock.testId);
                          const done = completedListeningTests.has(mock.testId);
                          return (
                            <div
                              key={mock.testId}
                              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3"
                            >
                              <div className="min-w-0 flex-1 space-y-0.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                                    {info.shortTitle}
                                  </span>
                                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                    {info.title}
                                  </span>
                                  {mock.badge && (
                                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                                      {mock.badge}
                                    </span>
                                  )}
                                  {done && (
                                    <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                                      <CheckCircle2 className="w-3 h-3" />
                                      Done
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                  {info.listeningTopics}
                                </p>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  unlocked
                                    ? onStartListeningTest(mock.testId, selectedDay.day)
                                    : onUnlockTest(mock.testId, 'listening')
                                }
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                                  unlocked
                                    ? 'bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400'
                                    : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                                }`}
                              >
                                {unlocked ? (
                                  <>
                                    <Play className="w-3 h-3" />
                                    Start Mock
                                  </>
                                ) : (
                                  <>
                                    <Lock className="w-3 h-3" />
                                    Unlock ({formatPrice(priceCents)})
                                  </>
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {selectedDay.assignedSectionTests &&
                      selectedDay.assignedSectionTests.length > 0 &&
                      activeSectionPart && (
                        <div className="border border-slate-200 dark:border-slate-800 rounded-lg divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
                          {selectedDay.assignedSectionTests.map((tId, idx) => {
                            const info = getTestInfo(tId);
                            const unlocked = isTestUnlocked(tId);
                            const sets = drillsByTestAndPart.get(`${tId}::${activeSectionPart}`) ?? [];
                            const allDone =
                              sets.length > 0 &&
                              sets.every((s) => completedDrillKeys.has(s.drillKey));
                            return (
                              <div
                                key={`${tId}-${activeSectionPart}`}
                                className="px-4 py-3 bg-white dark:bg-slate-900/60 flex flex-wrap items-center justify-between gap-2.5"
                              >
                                <div className="min-w-0 flex-1 space-y-0.5">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-[11px] font-mono font-semibold text-slate-400 dark:text-slate-500">
                                      #{idx + 1}
                                    </span>
                                    <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                                      {info.shortTitle}
                                    </span>
                                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                                      {info.title.replace(' GT', '')} · Section {activeSectionPart}
                                    </span>
                                    {allDone && (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                    )}
                                  </div>
                                  {sets[0]?.sectionLabel && (
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate pl-5">
                                      {sets[0].sectionLabel}
                                    </p>
                                  )}
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                  {!unlocked ? (
                                    <button
                                      type="button"
                                      onClick={() => onUnlockTest(tId, 'listening')}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                                    >
                                      <Lock className="w-3 h-3" />
                                      Unlock
                                    </button>
                                  ) : (
                                    sets.map((s) => {
                                      const done = completedDrillKeys.has(s.drillKey);
                                      return (
                                        <button
                                          key={s.drillKey}
                                          type="button"
                                          onClick={() =>
                                            handleLaunchPlanDrill(s.drillKey, selectedDay.day)
                                          }
                                          className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors ${
                                            done
                                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                                              : 'border-sky-200 bg-sky-50/70 text-[#1e3a5f] dark:border-sky-800/60 dark:bg-sky-950/30 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/40'
                                          }`}
                                        >
                                          <Headphones className="w-3 h-3" />
                                          {shortQuestionType(s.questionType)}
                                          {done && <Check className="w-3 h-3" />}
                                        </button>
                                      );
                                    })
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                  </div>
                )}

                {/* Day 1 or Day 6 Score Input */}
                {(selectedDay.day === 1 || selectedDay.day === 6) && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-3">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div className="space-y-1">
                        <label
                          htmlFor={`plan-score-${selectedDay.day}`}
                          className="text-xs font-semibold text-slate-800 dark:text-slate-100 block"
                        >
                          {selectedDay.day === 1
                            ? 'Day 1 Baseline Score (out of 40)'
                            : 'Day 6 Mid-Plan Score (out of 40)'}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id={`plan-score-${selectedDay.day}`}
                            type="number"
                            min={0}
                            max={40}
                            value={selectedDay.day === 1 ? scoreDraft1 : scoreDraft6}
                            onChange={(e) =>
                              selectedDay.day === 1
                                ? setScoreDraft1(e.target.value)
                                : setScoreDraft6(e.target.value)
                            }
                            onBlur={(e) =>
                              handleSaveScore(
                                selectedDay.day === 1 ? 'day1Score' : 'day6Score',
                                e.target.value
                              )
                            }
                            placeholder="e.g. 28"
                            className="w-24 px-2.5 py-1.5 text-sm font-mono rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleSaveScore(
                                selectedDay.day === 1 ? 'day1Score' : 'day6Score',
                                selectedDay.day === 1 ? scoreDraft1 : scoreDraft6
                              )
                            }
                            className="px-3 py-1.5 text-xs font-semibold rounded-md bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:opacity-90"
                          >
                            Save Score
                          </button>
                          {latestListeningAttempt?.listening && (
                            <button
                              type="button"
                              onClick={() => {
                                const raw = latestListeningAttempt.listening?.rawScore;
                                if (raw === undefined) return;
                                if (selectedDay.day === 1) setScoreDraft1(String(raw));
                                else setScoreDraft6(String(raw));
                                handleSaveScore(
                                  selectedDay.day === 1 ? 'day1Score' : 'day6Score',
                                  String(raw)
                                );
                              }}
                              className="text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline"
                            >
                              Use latest ({latestListeningAttempt.listening.rawScore}/40)
                            </button>
                          )}
                        </div>
                      </div>
                      {(selectedDay.day === 1 ? day1Band : day6Band) !== null && (
                        <div className="text-right">
                          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Listening Band
                          </div>
                          <div className="text-lg font-bold font-mono text-[#1e3a5f] dark:text-sky-400">
                            {(selectedDay.day === 1 ? day1Band : day6Band)?.toFixed(1)}
                          </div>
                        </div>
                      )}
                    </div>

                    {selectedDay.day === 6 && (
                      <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                          Which section had the most mistakes? (Adds 2 extra sets on Day 7)
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {([1, 2, 3, 4] as const).map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => handleSelectWeakPart(p)}
                              className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                                weakPart === p
                                  ? 'border-[#1e3a5f] bg-[#1e3a5f] text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                                  : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              Section {p}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Task Checklist */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Today&apos;s Checklist
                  </h3>
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                    {selectedDay.tasks.map((task) => {
                      const checked = Boolean(progress.completedTasks[task.id]);
                      const displayLabel = getDynamicTaskLabel(
                        selectedDay.day,
                        task.id,
                        task.label
                      );
                      return (
                        <li key={task.id}>
                          <label className="flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => handleToggleTask(task.id)}
                              className="mt-0.5 w-4 h-4 rounded accent-[#1e3a5f] dark:accent-sky-400 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <span
                                className={`text-sm font-medium block ${
                                  checked
                                    ? 'line-through text-slate-400 dark:text-slate-500'
                                    : 'text-slate-900 dark:text-slate-100'
                                }`}
                              >
                                {displayLabel}
                              </span>
                              {task.detail && (
                                <span className="text-xs text-slate-500 dark:text-slate-400 block mt-0.5">
                                  {task.detail}
                                </span>
                              )}
                            </div>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleRunAction(selectedDay.primaryAction)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors"
                  >
                    {renderActionIcon(selectedDay.primaryAction.kind)}
                    {selectedDay.primaryAction.label}
                  </button>
                  {selectedDay.secondaryAction && (
                    <button
                      type="button"
                      onClick={() => handleRunAction(selectedDay.secondaryAction!)}
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      {renderActionIcon(selectedDay.secondaryAction.kind)}
                      {selectedDay.secondaryAction.label}
                    </button>
                  )}
                </div>
              </div>

              {/* Right column: Video Strategy Tips + Error Analysis Notes */}
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    Key Strategy Focus
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selectedDay.keyTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor={`plan-note-${selectedDay.day}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                    >
                      <NotebookPen className="w-3.5 h-3.5" />
                      Error Analysis &amp; Notes
                    </label>
                    <div className="flex items-center gap-3">
                      {importableMockAttempt?.listening && (
                        <button
                          type="button"
                          onClick={handleImportMockMistakes}
                          className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                        >
                          + Import {getTestInfo(importableMockAttempt.testId).shortTitle} (
                          {importableMockAttempt.listening.rawScore}/
                          {importableMockAttempt.listening.totalQuestions})
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleSaveNote(selectedDay.day, noteDraft)}
                        className="text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline whitespace-nowrap"
                      >
                        Save note
                      </button>
                    </div>
                  </div>
                  <textarea
                    id={`plan-note-${selectedDay.day}`}
                    rows={5}
                    maxLength={1200}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    onBlur={() => handleSaveNote(selectedDay.day, noteDraft)}
                    placeholder={selectedDay.notesPlaceholder}
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30 resize-y"
                  />
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 dark:text-slate-500">
                    <span>
                      Drills and mocks started from this day add your mistakes automatically.
                    </span>
                    <span className="font-mono tabular-nums shrink-0">{noteDraft.length}/1200</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Next / Previous day footer */}
            <div className="px-5 sm:px-6 py-3.5 bg-slate-50/70 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={selectedDayNum === 1}
                onClick={() => setSelectedDayNum((n) => Math.max(1, n - 1))}
                className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
              >
                ← Previous Day
              </button>
              <button
                type="button"
                disabled={selectedDayNum === 10}
                onClick={() => setSelectedDayNum((n) => Math.min(10, n + 1))}
                className="text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next Day →
              </button>
            </div>
          </article>

          {/* Grouped Cambridge 14, 16 & 15 GT Practice Materials always accessible below */}
          {renderMaterialsLibrary()}
        </>
      ) : (
        /* Full 10-Day Roadmap Overview */
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LISTENING_10_DAY_PLAN.map((d) => {
              const info = dayCompletion.find((c) => c.day === d.day);
              const complete = Boolean(info?.complete);
              const testBadges =
                d.assignedMocks?.map((m) => getTestInfo(m.testId).shortTitle) ??
                d.assignedSectionTests?.map((tId) => getTestInfo(tId).shortTitle) ??
                [];

              return (
                <div
                  key={d.day}
                  className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                    complete
                      ? 'border-emerald-200 bg-emerald-50/30 dark:border-emerald-800/60 dark:bg-emerald-950/15'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold font-mono text-slate-900 dark:text-slate-100">
                          DAY {d.day}
                        </span>
                        <span
                          className={`text-[11px] font-medium px-2 py-0.5 rounded border ${PHASE_STYLES[d.phase]}`}
                        >
                          {d.phase}
                        </span>
                      </div>
                      <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                        {complete && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        )}
                        {info?.doneCount ?? 0}/{info?.total ?? d.tasks.length}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {d.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {d.goal}
                    </p>
                    {testBadges.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {testBadges.map((b) => (
                          <span
                            key={b}
                            className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {d.estimatedMinutes}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDayNum(d.day);
                        setViewMode('focus');
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline"
                    >
                      {complete ? 'Review' : 'Open Day'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          {renderMaterialsLibrary()}
        </>
      )}

      {/* Confirm Reset Modal */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-4 anim-backdrop-in"
          role="dialog"
          aria-modal="true"
          aria-label="Reset 10-day listening plan"
        >
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-xl space-y-4 anim-modal-in">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Reset 10-Day Listening Plan?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              This will clear your checked tasks, saved day notes, and baseline scores for this plan.
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetProgress();
                  setSelectedDayNum(1);
                }}
                className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700"
              >
                Reset Progress
              </button>
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
};
