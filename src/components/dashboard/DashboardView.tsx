import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Gift,
  Headphones,
  Lock,
  PenLine,
  RotateCcw,
  Trash2,
  Unlock,
  X,
} from 'lucide-react';
import { TEST_CATALOG, getTestInfo } from '../../data/testCatalog';
import { formatPrice, FREE_TEST_IDS } from '../../services/paymentService';
import {
  getReadingPackageEntrySync,
  READING_PACKAGE_EVENT,
} from '../../services/readingPackageService';
import {
  getCompletedUniqueTestIds,
  getRecommendedNextTest,
  getTargetBandGap,
} from '../../utils/recommendations';
import {
  EvaluationRecord,
  ExamAttempt,
  ExamMode,
  ExamScope,
  ReferralSummary,
  TestId,
  UserProfile,
} from '../../types/exam';

interface DashboardViewProps {
  isSignedIn: boolean;
  profile: UserProfile | null;
  syncError: string | null;
  mode: ExamMode;
  attempts: ExamAttempt[];
  evaluationsByAttempt?: Record<string, EvaluationRecord>;
  draftStatusByTest: Record<TestId, { listening: boolean; reading: boolean; writing: boolean }>;
  unlockedTestIds: Set<TestId>;
  entitlementsLoading: boolean;
  priceCents: number;
  referralSummary?: ReferralSummary | null;
  referralNotice?: string | null;
  onDismissReferralNotice?: () => void;
  onOpenReferral?: () => void;
  onModeChange: (mode: ExamMode) => void;
  onStartExam: (testId: TestId, scope: ExamScope) => void;
  onUnlockTest: (testId: TestId, scope: ExamScope) => void;
  onViewAttempt: (attempt: ExamAttempt) => void;
  onDeleteAttempt: (attemptId: string) => void;
  onResetTestDraft: (testId: TestId) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  isSignedIn,
  profile,
  syncError,
  mode,
  attempts,
  evaluationsByAttempt = {},
  draftStatusByTest,
  unlockedTestIds,
  entitlementsLoading,
  priceCents,
  referralSummary = null,
  referralNotice = null,
  onDismissReferralNotice,
  onOpenReferral,
  onModeChange,
  onStartExam,
  onUnlockTest,
  onViewAttempt,
  onDeleteAttempt,
  onResetTestDraft,
}) => {
  const [bookFilter, setBookFilter] = useState<'all' | 'Cambridge IELTS 14' | 'Cambridge IELTS 15' | 'Cambridge IELTS 16' | 'Cambridge IELTS 17'>('all');
  const [testFilter, setTestFilter] = useState<'all' | TestId>('all');
  const [scopeFilter, setScopeFilter] = useState<'all' | ExamScope>('all');
  const [nudgeDismissed, setNudgeDismissed] = useState(false);
  const [readingPkgTick, setReadingPkgTick] = useState(0);

  useEffect(() => {
    const onPkgChange = () => setReadingPkgTick((t) => t + 1);
    window.addEventListener(READING_PACKAGE_EVENT, onPkgChange);
    return () => window.removeEventListener(READING_PACKAGE_EVENT, onPkgChange);
  }, []);

  const completedUniqueTests = useMemo(
    () => getCompletedUniqueTestIds(attempts),
    [attempts]
  );
  const recommendedNext = useMemo(
    () => getRecommendedNextTest(attempts, unlockedTestIds),
    [attempts, unlockedTestIds]
  );
  const recommendedUnlocked = recommendedNext
    ? FREE_TEST_IDS.has(recommendedNext.id) || unlockedTestIds.has(recommendedNext.id)
    : false;
  const hasLockedTests = unlockedTestIds.size < TEST_CATALOG.length;

  const visibleCatalog = useMemo(
    () =>
      bookFilter === 'all'
        ? TEST_CATALOG
        : TEST_CATALOG.filter((t) => t.book === bookFilter),
    [bookFilter]
  );

  const targetBand = profile?.targetBand ?? 7.0;

  const stats = useMemo(() => {
    const graded = attempts.filter((a) => a.overallBand > 0);
    const listeningAttempts = attempts.filter((a) => a.listening);
    const readingAttempts = attempts.filter((a) => a.reading);

    const avgBand =
      graded.length > 0
        ? graded.reduce((sum, a) => sum + a.overallBand, 0) / graded.length
        : null;
    const bestListening =
      listeningAttempts.length > 0
        ? Math.max(...listeningAttempts.map((a) => a.listening!.bandScore))
        : null;
    const bestReading =
      readingAttempts.length > 0
        ? Math.max(...readingAttempts.map((a) => a.reading!.bandScore))
        : null;

    return {
      totalAttempts: attempts.length,
      avgBand,
      bestListening,
      bestReading,
    };
  }, [attempts]);

  const latestGradedAttempt = useMemo(
    () => attempts.find((a) => a.overallBand > 0) ?? null,
    [attempts]
  );
  const latestBandGap = latestGradedAttempt
    ? getTargetBandGap(latestGradedAttempt.overallBand, targetBand)
    : 0;
  const readinessPercent = Math.round((completedUniqueTests.size / TEST_CATALOG.length) * 100);

  const filteredAttempts = useMemo(() => {
    return attempts.filter((a) => {
      if (testFilter !== 'all' && a.testId !== testFilter) return false;
      if (scopeFilter !== 'all' && a.scope !== scopeFilter) return false;
      return true;
    });
  }, [attempts, testFilter, scopeFilter]);

  const chartData = useMemo(() => {
    return [...attempts]
      .filter((a) => a.overallBand > 0)
      .reverse()
      .slice(-10);
  }, [attempts]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header + Session Timing */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#1e3a5f] dark:text-sky-400">
            Cambridge IELTS 14, 15, 16 &amp; 17 · General Training
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-tight headline-balance">
            IELTS Practice Tests
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Practice all {TEST_CATALOG.length} General Training tests from Cambridge IELTS 14, 15, 16 and 17 with Listening audio, split-pane Reading (IELTS 14), Writing tasks, and cloud-synced score reports.
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Session timing
          </span>
          <div
            role="radiogroup"
            aria-label="Session timing mode"
            className="relative grid grid-cols-2 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800"
          >
            <span
              aria-hidden="true"
              className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-md bg-white dark:bg-slate-900 shadow-sm transition-transform duration-200 ease-out ${
                mode === 'practice' ? 'translate-x-full' : 'translate-x-0'
              }`}
            />
            <button
              type="button"
              role="radio"
              aria-checked={mode === 'exam'}
              onClick={() => onModeChange('exam')}
              className={`relative z-10 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 ${
                mode === 'exam'
                  ? 'text-slate-900 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Strict Exam Timer
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={mode === 'practice'}
              onClick={() => onModeChange('practice')}
              className={`relative z-10 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 ${
                mode === 'practice'
                  ? 'text-slate-900 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Practice Mode (Pausable)
            </button>
          </div>
        </div>
      </section>

      {syncError && (
        <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-lg px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300">
          {syncError}
        </div>
      )}

      {/* Dismissible Return Nudge Banner (when user completed at least 1 test and still has locked tests) */}
      {isSignedIn &&
        !entitlementsLoading &&
        !nudgeDismissed &&
        hasLockedTests &&
        attempts.length > 0 &&
        recommendedNext && (
          <section className="anim-fade-in bg-white dark:bg-slate-900 border border-[#1e3a5f]/25 dark:border-sky-500/30 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5 min-w-0">
              <p className="text-xs font-semibold text-[#1e3a5f] dark:text-sky-400">
                Continue your preparation · {completedUniqueTests.size} of {TEST_CATALOG.length} tests completed
              </p>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-snug">
                {latestGradedAttempt && latestBandGap > 0
                  ? `Last score: Band ${latestGradedAttempt.overallBand.toFixed(1)} (${latestBandGap.toFixed(1)} below your ${targetBand.toFixed(1)} target). Try an unseen exam next.`
                  : latestGradedAttempt
                  ? `Last score: Band ${latestGradedAttempt.overallBand.toFixed(1)}. Test consistency on ${recommendedNext.shortTitle}.`
                  : `Ready for your next full simulation? Unlock ${recommendedNext.shortTitle}.`}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  recommendedUnlocked
                    ? onStartExam(recommendedNext.id, 'full')
                    : onUnlockTest(recommendedNext.id, 'full')
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0"
              >
                {recommendedUnlocked ? (
                  <>
                    <span>Start {recommendedNext.shortTitle}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Unlock {recommendedNext.shortTitle} · {formatPrice(priceCents)} CAD</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setNudgeDismissed(true)}
                aria-label="Dismiss reminder"
                className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </section>
        )}

      {/* Target-Band Readiness Progress Strip */}
      {isSignedIn && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex-1 space-y-2 min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Exam readiness · {completedUniqueTests.size} / {TEST_CATALOG.length} tests completed
              </span>
              <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {stats.avgBand !== null
                  ? `Avg ${stats.avgBand.toFixed(1)} · Target ${targetBand.toFixed(1)}`
                  : `Target Band ${targetBand.toFixed(1)}`}
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#1e3a5f] dark:bg-sky-400 anim-bar-grow transition-all duration-300"
                style={{ width: `${Math.max(readinessPercent, completedUniqueTests.size > 0 ? 6 : 0)}%` }}
              />
            </div>
          </div>

          {recommendedNext && !entitlementsLoading && (
            <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
              <div className="text-left lg:text-right">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Next recommended
                </p>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {recommendedNext.shortTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  recommendedUnlocked
                    ? onStartExam(recommendedNext.id, 'full')
                    : onUnlockTest(recommendedNext.id, 'full')
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                {recommendedUnlocked ? (
                  <>
                    <span>Start</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <Lock className="w-3 h-3" />
                    <span>Unlock · {formatPrice(priceCents)} CAD</span>
                  </>
                )}
              </button>
            </div>
          )}
        </section>
      )}

      {/* Referral Qualification Notice */}
      {referralNotice && (
        <div className="anim-fade-in bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl px-5 py-3.5 flex items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-emerald-900 dark:text-emerald-200">
            <Gift className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{referralNotice}</span>
          </p>
          <div className="flex items-center gap-2 shrink-0">
            {onOpenReferral && (
              <button
                type="button"
                onClick={onOpenReferral}
                className="px-3 py-1.5 text-xs font-semibold rounded-md bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-colors whitespace-nowrap"
              >
                Claim Free Test
              </button>
            )}
            {onDismissReferralNotice && (
              <button
                type="button"
                onClick={onDismissReferralNotice}
                aria-label="Dismiss referral notice"
                className="p-1 rounded text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Refer a Friend Strip */}
      {isSignedIn && onOpenReferral && (hasLockedTests || (referralSummary?.usableCredits ?? 0) > 0) && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 shrink-0">
              <Gift className="w-4 h-4" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {(referralSummary?.usableCredits ?? 0) > 0
                  ? `You have ${referralSummary?.usableCredits} free referral test unlock${referralSummary?.usableCredits === 1 ? '' : 's'} ready`
                  : referralSummary?.invitedStatus === 'pending'
                  ? 'Friend invite active — complete 1 Listening test to unlock a bonus test'
                  : 'Refer a friend · You both unlock an extra test free'}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {referralSummary
                  ? `${referralSummary.unlockedTests.length}/${referralSummary.maxUnlocks} referral unlocks used · ${referralSummary.pendingFriendsCount} pending`
                  : 'Share your invite link and earn up to 3 free test unlocks when friends finish 1 Listening test.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenReferral}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            {(referralSummary?.usableCredits ?? 0) > 0 ? (
              <>
                <Unlock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Claim Free Test</span>
              </>
            ) : (
              <>
                <Gift className="w-3.5 h-3.5" />
                <span>Invite Friends</span>
              </>
            )}
          </button>
        </section>
      )}

      {/* Practice Test Library */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Practice Test Library
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {!isSignedIn
                ? `1st test free · ${formatPrice(priceCents)} CAD / additional test · Sign in to start`
                : entitlementsLoading
                ? 'Checking unlocked tests...'
                : unlockedTestIds.size >= TEST_CATALOG.length
                ? `All ${TEST_CATALOG.length} tests unlocked`
                : `${unlockedTestIds.size} of ${TEST_CATALOG.length} unlocked · 1st test free · ${formatPrice(priceCents)} CAD / test`}
            </span>
          </div>
          <div className="flex items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 w-full sm:w-auto overflow-x-auto no-scrollbar">
            {(
              [
                { id: 'all', label: `All (${TEST_CATALOG.length})` },
                {
                  id: 'Cambridge IELTS 14',
                  label: `IELTS 14 (${TEST_CATALOG.filter((t) => t.book === 'Cambridge IELTS 14').length})`,
                },
                {
                  id: 'Cambridge IELTS 15',
                  label: `IELTS 15 (${TEST_CATALOG.filter((t) => t.book === 'Cambridge IELTS 15').length})`,
                },
                {
                  id: 'Cambridge IELTS 16',
                  label: `IELTS 16 (${TEST_CATALOG.filter((t) => t.book === 'Cambridge IELTS 16').length})`,
                },
                {
                  id: 'Cambridge IELTS 17',
                  label: `IELTS 17 (${TEST_CATALOG.filter((t) => t.book === 'Cambridge IELTS 17').length})`,
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBookFilter(opt.id)}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  bookFilter === opt.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5" data-reading-tick={readingPkgTick}>
          {visibleCatalog.map((test, idx) => {
            const drafts = draftStatusByTest[test.id];
            const hasAnyDraft = drafts.listening || drafts.reading || drafts.writing;
            const readingEntry = test.hasReading ? getReadingPackageEntrySync(test.id) : null;
            const isFree = FREE_TEST_IDS.has(test.id);
            const isUnlocked = isFree || unlockedTestIds.has(test.id);
            const isRecommended =
              isSignedIn &&
              !entitlementsLoading &&
              recommendedNext?.id === test.id &&
              !isUnlocked;
            const priceLabel = `${formatPrice(priceCents)} CAD`;
            const staggerClass =
              idx < 6
                ? `stagger-${idx + 1}`
                : '';
            return (
              <div
                key={`${bookFilter}-${test.id}`}
                className={`anim-fade-up ${staggerClass} bg-white dark:bg-slate-900 rounded-xl p-6 flex flex-col justify-between gap-5 border transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
                  isRecommended
                    ? 'border-[#1e3a5f]/50 dark:border-sky-400/50 hover:border-[#1e3a5f]/70 dark:hover:border-sky-400/70'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#1e3a5f] dark:text-sky-400">
                        {isRecommended ? `Recommended next · ${test.subtitle}` : test.subtitle}
                      </p>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                        {test.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {hasAnyDraft && (
                        <button
                          type="button"
                          onClick={() => onResetTestDraft(test.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 whitespace-nowrap shrink-0"
                          title="Clear saved draft answers for this test"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset Draft</span>
                        </button>
                      )}
                      {isFree ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Free</span>
                        </span>
                      ) : isUnlocked ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Unlocked</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          <Lock className="w-3 h-3 text-slate-400 dark:text-slate-500" />
                          <span>{priceLabel}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <dl className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <div>
                      <dt className="inline font-semibold text-slate-800 dark:text-slate-200">
                        Listening:{' '}
                      </dt>
                      <dd className="inline">{test.listeningTopics}</dd>
                    </div>
                    {test.hasReading && (
                      <div>
                        <dt className="inline font-semibold text-slate-800 dark:text-slate-200">
                          Reading:{' '}
                        </dt>
                        <dd className="inline">
                          {readingEntry?.pkg.topicsSummary ? (
                            <span>{readingEntry.pkg.topicsSummary}</span>
                          ) : (
                            <span>
                              {test.readingTopics || 'Passages & Q1–40'} ·{' '}
                              <span className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                                Add public/assets/reading/{test.id}.json
                              </span>
                            </span>
                          )}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {hasAnyDraft && (
                    <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                      Saved draft in progress:{' '}
                      {[
                        drafts.listening ? 'Listening' : null,
                        drafts.reading ? 'Reading' : null,
                        drafts.writing ? 'Writing' : null,
                      ]
                        .filter(Boolean)
                        .join(', ')}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  {isUnlocked ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onStartExam(test.id, 'full')}
                        className="btn-tactile px-4 py-2 text-xs font-semibold rounded-md bg-[#1e3a5f] hover:bg-[#162d4b] text-white dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap shrink-0"
                      >
                        Start Full Exam
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartExam(test.id, 'listening')}
                        className="btn-tactile inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                      >
                        <Headphones className="w-3.5 h-3.5" />
                        <span>Listening</span>
                      </button>
                      {test.hasReading && (
                        <button
                          type="button"
                          onClick={() => onStartExam(test.id, 'reading')}
                          className="btn-tactile inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Reading</span>
                        </button>
                      )}
                      {test.hasWriting && (
                        <button
                          type="button"
                          onClick={() => onStartExam(test.id, 'writing')}
                          className="btn-tactile inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                        >
                          <PenLine className="w-3.5 h-3.5" />
                          <span>Writing</span>
                        </button>
                      )}
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled={entitlementsLoading}
                        onClick={() => onUnlockTest(test.id, 'full')}
                        className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#1e3a5f] hover:bg-[#162d4b] text-white dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap shrink-0 disabled:opacity-50"
                      >
                        {(referralSummary?.usableCredits ?? 0) > 0 ? (
                          <>
                            <Unlock className="w-3.5 h-3.5" />
                            <span>Unlock Free (Referral)</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            <span>Unlock Test · {priceLabel}</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        disabled={entitlementsLoading}
                        onClick={() => onUnlockTest(test.id, 'listening')}
                        className="btn-tactile inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 disabled:opacity-50"
                      >
                        <Headphones className="w-3.5 h-3.5" />
                        <span>Listening</span>
                      </button>
                      {test.hasReading && (
                        <button
                          type="button"
                          disabled={entitlementsLoading}
                          onClick={() => onUnlockTest(test.id, 'reading')}
                          className="btn-tactile inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 disabled:opacity-50"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Reading</span>
                        </button>
                      )}
                      {test.hasWriting && (
                        <button
                          type="button"
                          disabled={entitlementsLoading}
                          onClick={() => onUnlockTest(test.id, 'writing')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
                        >
                          <PenLine className="w-3.5 h-3.5" />
                          <span>Writing</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* KPI Row + Band Score Trend (for signed-in users) */}
      {isSignedIn && (
        <>
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="anim-fade-up stagger-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Average Band</p>
              <p className="mt-1.5 text-3xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100 transition-all duration-300">
                {stats.avgBand !== null ? stats.avgBand.toFixed(1) : '—'}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                Target: {targetBand.toFixed(1)}
              </p>
            </div>

            <div className="anim-fade-up stagger-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Best Listening</p>
              <p className="mt-1.5 text-3xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100 transition-all duration-300">
                {stats.bestListening !== null ? stats.bestListening.toFixed(1) : '—'}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Out of 9.0</p>
            </div>

            <div className="anim-fade-up stagger-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Best Reading</p>
              <p className="mt-1.5 text-3xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100 transition-all duration-300">
                {stats.bestReading !== null ? stats.bestReading.toFixed(1) : '—'}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Out of 9.0</p>
            </div>

            <div className="anim-fade-up stagger-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Attempts Completed</p>
              <p className="mt-1.5 text-3xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100 transition-all duration-300">
                {stats.totalAttempts}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Synced to cloud
              </p>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Band Score Trend
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Track your Listening, Reading, and Overall scores relative to your target band.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1e3a5f] dark:bg-sky-400" />
                  Overall
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  Listening
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-600 dark:bg-amber-400" />
                  Reading
                </span>
              </div>
            </div>

            {chartData.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                Complete a Listening, Reading, or Full Exam attempt to plot your band score trend.
              </div>
            ) : (
              <BandTrendChart data={chartData} targetBand={targetBand} />
            )}
          </section>
        </>
      )}

      {/* Attempt History (for signed-in users) */}
      {isSignedIn && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Attempt History
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={testFilter}
                onChange={(e) => setTestFilter(e.target.value as 'all' | TestId)}
                aria-label="Filter attempts by test"
                className="px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
              >
                <option value="all">All Tests</option>
                {TEST_CATALOG.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
              <select
                value={scopeFilter}
                onChange={(e) => setScopeFilter(e.target.value as 'all' | ExamScope)}
                aria-label="Filter attempts by module"
                className="px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
              >
                <option value="all">All Modules</option>
                <option value="full">Full Exam</option>
                <option value="listening">Listening</option>
                <option value="reading">Reading</option>
                <option value="writing">Writing</option>
              </select>
            </div>
          </div>

          {filteredAttempts.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No completed attempts match this filter yet.
            </div>
          ) : (
            <>
              {/* Mobile Attempt Cards */}
              <div className="sm:hidden divide-y divide-slate-100 dark:divide-slate-800">
                {filteredAttempts.map((a) => {
                  const ev = evaluationsByAttempt[a.id];
                  const bandLabel =
                    ev?.status === 'scored' && typeof ev.overallBand === 'number'
                      ? a.overallBand > 0
                        ? `${a.overallBand.toFixed(1)} · W ${ev.overallBand.toFixed(1)}`
                        : `W ${ev.overallBand.toFixed(1)}`
                      : ev?.status === 'claimed'
                      ? a.overallBand > 0
                        ? `${a.overallBand.toFixed(1)} · Reviewing`
                        : 'Reviewing'
                      : ev?.status === 'submitted'
                      ? a.overallBand > 0
                        ? `${a.overallBand.toFixed(1)} · Submitted`
                        : 'Submitted'
                      : a.overallBand > 0
                      ? `Band ${a.overallBand.toFixed(1)}`
                      : 'Draft';

                  return (
                    <div key={a.id} className="p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {getTestInfo(a.testId).shortTitle}
                            <span className="ml-2 text-xs font-normal capitalize text-slate-500 dark:text-slate-400">
                              {a.scope} · {a.mode}
                            </span>
                          </p>
                          <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                            {new Date(a.dateIso).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                        <span className="text-sm font-mono font-bold tabular-nums text-[#1e3a5f] dark:text-sky-400 shrink-0">
                          {bandLabel}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                        {a.listening && (
                          <span>L: {a.listening.bandScore.toFixed(1)} ({a.listening.rawScore}/40)</span>
                        )}
                        {a.reading && (
                          <span>R: {a.reading.bandScore.toFixed(1)} ({a.reading.rawScore}/40)</span>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => onViewAttempt(a)}
                          className="inline-flex items-center min-h-[36px] text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline"
                        >
                          View report →
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteAttempt(a.id)}
                          aria-label={`Delete attempt from ${new Date(a.dateIso).toLocaleDateString()}`}
                          className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] p-1.5 rounded text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <th className="py-2.5 px-5">Date</th>
                    <th className="py-2.5 px-4">Test</th>
                    <th className="py-2.5 px-4">Scope</th>
                    <th className="py-2.5 px-4">Listening</th>
                    <th className="py-2.5 px-4">Reading</th>
                    <th className="py-2.5 px-4">Band</th>
                    <th className="py-2.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {filteredAttempts.map((a) => (
                    <tr
                      key={a.id}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="py-3 px-5 text-xs font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {new Date(a.dateIso).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                        {getTestInfo(a.testId).shortTitle}
                      </td>
                      <td className="py-3 px-4 text-xs capitalize text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {a.scope} · {a.mode}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {a.listening ? `${a.listening.bandScore.toFixed(1)} (${a.listening.rawScore}/40)` : '—'}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {a.reading ? `${a.reading.bandScore.toFixed(1)} (${a.reading.rawScore}/40)` : '—'}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold tabular-nums text-[#1e3a5f] dark:text-sky-400 whitespace-nowrap">
                        {(() => {
                          const ev = evaluationsByAttempt[a.id];
                          if (ev?.status === 'scored' && typeof ev.overallBand === 'number') {
                            return a.overallBand > 0
                              ? `${a.overallBand.toFixed(1)} · W ${ev.overallBand.toFixed(1)}`
                              : `W ${ev.overallBand.toFixed(1)}`;
                          }
                          if (ev?.status === 'claimed') {
                            return a.overallBand > 0 ? `${a.overallBand.toFixed(1)} · Reviewing` : 'Reviewing';
                          }
                          if (ev?.status === 'submitted') {
                            return a.overallBand > 0 ? `${a.overallBand.toFixed(1)} · Submitted` : 'Submitted';
                          }
                          return a.overallBand > 0 ? a.overallBand.toFixed(1) : 'Draft';
                        })()}
                      </td>
                      <td className="py-3 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onViewAttempt(a)}
                            className="text-xs font-semibold text-[#1e3a5f] dark:text-sky-400 hover:underline"
                          >
                            View report
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteAttempt(a.id)}
                            aria-label={`Delete attempt from ${new Date(a.dateIso).toLocaleDateString()}`}
                            className="p-1 rounded text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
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
      )}
    </main>
  );
};

interface BandTrendChartProps {
  data: ExamAttempt[];
  targetBand: number;
}

const BandTrendChart: React.FC<BandTrendChartProps> = ({ data, targetBand }) => {
  const width = 760;
  const height = 220;
  const padL = 36;
  const padR = 20;
  const padT = 16;
  const padB = 34;
  const minBand = 3;
  const maxBand = 9;

  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const yFor = (band: number) => padT + ((maxBand - Math.max(minBand, Math.min(maxBand, band))) / (maxBand - minBand)) * plotH;
  const xFor = (idx: number) =>
    data.length === 1 ? padL + plotW / 2 : padL + (idx / (data.length - 1)) * plotW;

  const buildPath = (points: Array<{ x: number; y: number }>) =>
    points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

  const overallPts = data.map((d, i) => ({ x: xFor(i), y: yFor(d.overallBand), band: d.overallBand }));
  const listeningPts = data
    .map((d, i) => (d.listening ? { x: xFor(i), y: yFor(d.listening.bandScore), band: d.listening.bandScore } : null))
    .filter((p): p is { x: number; y: number; band: number } => p !== null);
  const readingPts = data
    .map((d, i) => (d.reading ? { x: xFor(i), y: yFor(d.reading.bandScore), band: d.reading.bandScore } : null))
    .filter((p): p is { x: number; y: number; band: number } => p !== null);

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Band score trend chart">
        {[3, 4, 5, 6, 7, 8, 9].map((b) => (
          <g key={b}>
            <line
              x1={padL}
              x2={width - padR}
              y1={yFor(b)}
              y2={yFor(b)}
              stroke="currentColor"
              className="text-slate-200 dark:text-slate-800"
              strokeWidth={1}
            />
            <text
              x={padL - 8}
              y={yFor(b) + 4}
              textAnchor="end"
              className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono"
            >
              {b}.0
            </text>
          </g>
        ))}

        {/* Target Band Line */}
        <line
          x1={padL}
          x2={width - padR}
          y1={yFor(targetBand)}
          y2={yFor(targetBand)}
          stroke="#1e3a5f"
          strokeDasharray="4 4"
          strokeOpacity={0.45}
          strokeWidth={1.5}
        />

        {listeningPts.length > 1 && (
          <path pathLength={100} d={buildPath(listeningPts)} fill="none" stroke="#059669" strokeWidth={2} className="anim-chart-line" />
        )}
        {readingPts.length > 1 && (
          <path pathLength={100} d={buildPath(readingPts)} fill="none" stroke="#d97706" strokeWidth={2} className="anim-chart-line stagger-1" />
        )}
        {overallPts.length > 1 && (
          <path pathLength={100} d={buildPath(overallPts)} fill="none" stroke="#1e3a5f" strokeWidth={2.5} className="dark:stroke-sky-400 anim-chart-line stagger-2" />
        )}

        {listeningPts.map((p, i) => (
          <circle key={`l-${i}`} cx={p.x} cy={p.y} r={3.5} fill="#059669" className="anim-chart-dot" />
        ))}
        {readingPts.map((p, i) => (
          <circle key={`r-${i}`} cx={p.x} cy={p.y} r={3.5} fill="#d97706" className="anim-chart-dot" />
        ))}
        {overallPts.map((p, i) => (
          <circle
            key={`o-${i}`}
            cx={p.x}
            cy={p.y}
            r={4.5}
            fill="#1e3a5f"
            className="dark:fill-sky-400 anim-chart-dot"
          />
        ))}

        {data.map((d, i) => (
          <text
            key={d.id}
            x={xFor(i)}
            y={height - 10}
            textAnchor="middle"
            className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono"
          >
            {getTestInfo(d.testId).shortTitle} · {new Date(d.dateIso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </text>
        ))}
      </svg>
    </div>
  );
};
