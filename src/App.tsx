import { Component, ErrorInfo, lazy, ReactNode, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { BookOpen, CalendarDays, ChevronDown, ClipboardCheck, Clock, Cloud, Gift, Home, LogIn, LogOut, Moon, Pause, Play, Sun, Type, X } from 'lucide-react';
import { DashboardView } from './components/dashboard/DashboardView';
import { NavigatorBar } from './components/exam/NavigatorBar';
import { getListeningMeta, getReadingMeta, getTestInfo } from './data/testCatalog';

const ListeningExam = lazy(() =>
  import('./components/exam/ListeningExam').then((m) => ({ default: m.ListeningExam }))
);
const ReadingExam = lazy(() =>
  import('./components/exam/ReadingExam').then((m) => ({ default: m.ReadingExam }))
);
const WritingExam = lazy(() =>
  import('./components/exam/WritingExam').then((m) => ({ default: m.WritingExam }))
);
const ResultsView = lazy(() =>
  import('./components/dashboard/ResultsView').then((m) => ({ default: m.ResultsView }))
);
const ExaminerDeskView = lazy(() =>
  import('./components/examiner/ExaminerDeskView').then((m) => ({ default: m.ExaminerDeskView }))
);
const VocabularyView = lazy(() =>
  import('./components/vocabulary/VocabularyView').then((m) => ({ default: m.VocabularyView }))
);
const StudyPlanView = lazy(() =>
  import('./components/plan/StudyPlanView').then((m) => ({ default: m.StudyPlanView }))
);
const SignInModal = lazy(() =>
  import('./components/modals/SignInModal').then((m) => ({ default: m.SignInModal }))
);
const UnlockTestModal = lazy(() =>
  import('./components/modals/UnlockTestModal').then((m) => ({ default: m.UnlockTestModal }))
);
const WritingReviewCheckoutModal = lazy(() =>
  import('./components/modals/WritingReviewCheckoutModal').then((m) => ({
    default: m.WritingReviewCheckoutModal,
  }))
);
const ReferralModal = lazy(() =>
  import('./components/modals/ReferralModal').then((m) => ({ default: m.ReferralModal }))
);

import { ModalSkeleton, ViewSkeleton } from './components/common/ViewSkeleton';
import { auth, googleProvider } from './firebase';
import {
  ALL_TEST_IDS,
  createEmptyDraft,
  deleteAttemptFromCloud,
  deleteDraftFromCloud,
  fetchUserAttempts,
  fetchUserDrafts,
  loadOrCreateUserProfile,
  saveAttemptToCloud,
  saveDraftToCloud,
  updateUserPreferences,
} from './services/firestoreService';
import {
  evaluateWritingWithAi,
  fetchPaymentConfig,
  fetchUserEntitlements,
  formatPrice,
  FREE_TEST_IDS,
  PaymentConfig,
  verifyPaymentSession,
} from './services/paymentService';
import {
  fetchCandidateEvaluations,
  submitWritingForEvaluation,
  withdrawEvaluation,
} from './services/evaluationService';
import { resolveCurrentUserRole } from './services/roleService';
import {
  EmailConfig,
  fetchEmailConfig,
  sendScoreSummaryEmail,
  syncEmailPreference,
} from './services/emailService';
import { getRecommendedNextTest, getWeakestQuestionType } from './utils/recommendations';
import {
  createVocabularyItem,
  deleteVocabularyItem,
  fetchUserVocabulary,
  isSpellingMistakeItem,
  normalizeWordKey,
  recordVocabularyReview,
  updateVocabularyCard,
} from './services/vocabularyService';
import {
  createDrillRecord,
  fetchUserDrills,
  loadLocalDrills,
  saveLocalDrills,
} from './services/drillService';
import {
  claimPendingReferralForNewUser,
  createEmptyReferralSummary,
  fetchReferralSummary,
  getPendingReferralCode,
  normalizeReferralCode,
  qualifyReferralAfterAttempt,
  redeemReferralCredit,
  setPendingReferralCode,
} from './services/referralService';
import {
  StudyPlanProgress,
  createEmptyListeningPlan,
  createEmptyReadingPlan,
  fetchListeningPlan,
  fetchReadingPlan,
  loadLocalListeningPlan,
  loadLocalReadingPlan,
  saveListeningPlan,
  saveLocalListeningPlan,
  saveLocalReadingPlan,
  saveReadingPlan,
} from './services/studyPlanService';
import {
  appendNoteLineWithinLimit,
  buildSpellingVocabularyPayload,
  extractSpellingMistakes,
  formatListeningMockMistakeNote,
} from './services/drillAnalysisService';
import {
  AppView,
  DrillRecord,
  EvaluationRecord,
  ExamAttempt,
  ExamMode,
  ExamScope,
  FontScale,
  ModuleResult,
  ModuleType,
  ReferralSummary,
  SaveDrillPayload,
  SaveVocabularyPayload,
  TestDraft,
  TestId,
  UserProfile,
  UserRole,
  VocabularyItem,
  VocabularyStatus,
} from './types/exam';
import { countWords, formatTime, gradeModule, roundIeltsBand } from './utils/scoring';

const LISTENING_SECONDS = 32 * 60; // 30 min audio + 2 min review
const READING_SECONDS = 60 * 60;
const WRITING_SECONDS = 60 * 60;

const STORAGE_DARK = 'ielts15_dark';
const STORAGE_LOCAL_ATTEMPTS = 'ielts15_all_attempts';
const BAND_TARGETS = [5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0];

function createEmptyDraftsRecord(): Record<TestId, TestDraft> {
  const record = {} as Record<TestId, TestDraft>;
  for (const id of ALL_TEST_IDS) {
    record[id] = createEmptyDraft();
  }
  return record;
}

function createEmptyExistsRecord(): Record<TestId, boolean> {
  const record = {} as Record<TestId, boolean>;
  for (const id of ALL_TEST_IDS) {
    record[id] = false;
  }
  return record;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f6f7f9] dark:bg-slate-950 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3 text-center">
            <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Something went wrong
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              The interface encountered an unexpected error. Refresh the page to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-xs font-semibold rounded-md bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function SimulatorApp() {
  const [view, setView] = useState<AppView>('home');
  const [activeTestId, setActiveTestId] = useState<TestId>('test2');
  const [mode, setMode] = useState<ExamMode>('exam');
  const [scope, setScope] = useState<ExamScope>('full');
  const [activeModule, setActiveModule] = useState<ModuleType>('listening');
  const [activePart, setActivePart] = useState(1);
  const [activeQuestion, setActiveQuestion] = useState(1);
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [dark, setDark] = useState<boolean>(() => readJson(STORAGE_DARK, false));

  const [drafts, setDrafts] = useState<Record<TestId, TestDraft>>(() => createEmptyDraftsRecord());

  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [activeAttempt, setActiveAttempt] = useState<ExamAttempt | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [userRole, setUserRole] = useState<UserRole>('candidate');
  const [evaluations, setEvaluations] = useState<EvaluationRecord[]>([]);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [aiEvaluating, setAiEvaluating] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [vocabItems, setVocabItems] = useState<VocabularyItem[]>([]);
  const [vocabLoading, setVocabLoading] = useState(false);
  const [vocabError, setVocabError] = useState<string | null>(null);
  const [drillHistory, setDrillHistory] = useState<DrillRecord[]>(() => loadLocalDrills());
  const [listeningPlan, setListeningPlan] = useState<StudyPlanProgress>(() =>
    loadLocalListeningPlan()
  );
  const [readingPlan, setReadingPlan] = useState<StudyPlanProgress>(() =>
    loadLocalReadingPlan()
  );
  const [planLoading, setPlanLoading] = useState(false);
  const [planError, setPlanError] = useState<string | null>(null);
  const [readingPlanError, setReadingPlanError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [syncError, setSyncError] = useState<string | null>(null);

  const [timeLeft, setTimeLeft] = useState(LISTENING_SECONDS);
  const [timerPaused, setTimerPaused] = useState(false);
  const [listeningTimeSpent, setListeningTimeSpent] = useState(0);
  const [pendingListeningResult, setPendingListeningResult] = useState<ModuleResult | null>(null);
  const [pendingReadingResult, setPendingReadingResult] = useState<ModuleResult | null>(null);

  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [confirmEndOpen, setConfirmEndOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [bottomBarHidden, setBottomBarHidden] = useState(false);
  const [savingPrefs, setSavingPrefs] = useState(false);
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig | null>(null);
  const [emailConfig, setEmailConfig] = useState<EmailConfig>({
    configured: false,
    audienceSyncEnabled: false,
  });
  const [emailReportStatus, setEmailReportStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [emailReportMessage, setEmailReportMessage] = useState<string | null>(null);
  const [emailPrefNotice, setEmailPrefNotice] = useState<{
    kind: 'info' | 'error';
    text: string;
  } | null>(null);
  const [unlockedTestIds, setUnlockedTestIds] = useState<Set<TestId>>(() => new Set(FREE_TEST_IDS));
  const [entitlementsLoading, setEntitlementsLoading] = useState(false);
  const [referralSummary, setReferralSummary] = useState<ReferralSummary | null>(null);
  const [referralLoading, setReferralLoading] = useState(false);
  const [referralModalOpen, setReferralModalOpen] = useState(false);
  const [referralError, setReferralError] = useState<string | null>(null);
  const [referralNotice, setReferralNotice] = useState<string | null>(null);
  const [redeemingTestId, setRedeemingTestId] = useState<TestId | null>(null);
  const [hasPendingReferral, setHasPendingReferral] = useState<boolean>(() =>
    Boolean(getPendingReferralCode())
  );
  const [checkoutTarget, setCheckoutTarget] = useState<{
    testId: TestId;
    scope: ExamScope;
    fresh: boolean;
  } | null>(null);
  const [writingCheckoutAttempt, setWritingCheckoutAttempt] = useState<ExamAttempt | null>(null);
  const [retakePrompt, setRetakePrompt] = useState<{
    testId: TestId;
    scope: ExamScope;
    fresh: boolean;
  } | null>(null);
  const [signInModalOpen, setSignInModalOpen] = useState(false);
  const [pendingAuthAction, setPendingAuthAction] = useState<{
    testId: TestId;
    scope: ExamScope;
    fresh: boolean;
  } | null>(null);
  const pendingAuthActionRef = useRef<{
    testId: TestId;
    scope: ExamScope;
    fresh: boolean;
  } | null>(null);
  pendingAuthActionRef.current = pendingAuthAction;
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const mobileAccountMenuRef = useRef<HTMLDivElement>(null);
  const bottomAvatarBtnRef = useRef<HTMLButtonElement>(null);
  const lastScrollYRef = useRef(0);

  const draftsRef = useRef<Record<TestId, TestDraft>>(drafts);
  const userRef = useRef<User | null>(user);
  const profileRef = useRef<UserProfile | null>(profile);
  const emailConfigRef = useRef<EmailConfig>(emailConfig);
  const attemptsRef = useRef<ExamAttempt[]>(attempts);
  const unlockedTestIdsRef = useRef<Set<TestId>>(unlockedTestIds);
  const referralSummaryRef = useRef<ReferralSummary | null>(referralSummary);
  const vocabItemsRef = useRef<VocabularyItem[]>(vocabItems);
  const savingVocabKeysRef = useRef<Set<string>>(new Set());
  const listeningPlanRef = useRef<StudyPlanProgress>(listeningPlan);
  const readingPlanRef = useRef<StudyPlanProgress>(readingPlan);
  const pendingPlanMockDayRef = useRef<number | null>(null);
  const pendingPlanReadingMockDayRef = useRef<number | null>(null);
  const draftsHydratedRef = useRef(false);
  const cloudDraftExistsRef = useRef<Record<TestId, boolean>>(createEmptyExistsRecord());
  const dirtyDraftsRef = useRef<Set<TestId>>(new Set());
  const saveTimersRef = useRef<Partial<Record<TestId, number>>>({});

  draftsRef.current = drafts;
  userRef.current = user;
  profileRef.current = profile;
  emailConfigRef.current = emailConfig;
  attemptsRef.current = attempts;
  unlockedTestIdsRef.current = unlockedTestIds;
  referralSummaryRef.current = referralSummary;
  vocabItemsRef.current = vocabItems;
  listeningPlanRef.current = listeningPlan;
  readingPlanRef.current = readingPlan;

  const activeDraft = drafts[activeTestId];
  const activeTestInfo = getTestInfo(activeTestId);

  const clearDraftTimer = useCallback((testId?: TestId) => {
    const ids: TestId[] = testId ? [testId] : ALL_TEST_IDS;
    for (const id of ids) {
      const timer = saveTimersRef.current[id];
      if (timer !== undefined) {
        window.clearTimeout(timer);
        delete saveTimersRef.current[id];
      }
    }
  }, []);

  const flushDraftSave = useCallback(
    async (testId?: TestId) => {
      const currentUser = userRef.current;
      if (!currentUser || !draftsHydratedRef.current) return;
      const ids: TestId[] = testId ? [testId] : ALL_TEST_IDS;
      for (const id of ids) {
        clearDraftTimer(id);
        if (!dirtyDraftsRef.current.has(id)) continue;
        dirtyDraftsRef.current.delete(id);
        try {
          await saveDraftToCloud(currentUser.uid, id, draftsRef.current[id]);
          cloudDraftExistsRef.current[id] = true;
        } catch {
          dirtyDraftsRef.current.add(id);
          setSyncError('Could not save your draft to the database. Please check your connection.');
        }
      }
    },
    [clearDraftTimer]
  );

  const scheduleDraftSave = useCallback(
    (testId: TestId) => {
      if (!userRef.current || !draftsHydratedRef.current) return;
      dirtyDraftsRef.current.add(testId);
      clearDraftTimer(testId);
      saveTimersRef.current[testId] = window.setTimeout(() => {
        delete saveTimersRef.current[testId];
        void flushDraftSave(testId);
      }, 1200);
    },
    [clearDraftTimer, flushDraftSave]
  );

  const removeDraftFromDb = useCallback(
    async (testId: TestId) => {
      clearDraftTimer(testId);
      dirtyDraftsRef.current.delete(testId);
      const currentUser = userRef.current;
      if (!currentUser || !cloudDraftExistsRef.current[testId]) return;
      cloudDraftExistsRef.current[testId] = false;
      try {
        await deleteDraftFromCloud(currentUser.uid, testId);
      } catch {
        cloudDraftExistsRef.current[testId] = true;
        setSyncError('Could not clear your saved draft in the database.');
      }
    },
    [clearDraftTimer]
  );

  const updateActiveDraft = useCallback(
    (updater: (prev: TestDraft) => TestDraft, syncCloud = true) => {
      const next = updater(draftsRef.current[activeTestId]);
      draftsRef.current = { ...draftsRef.current, [activeTestId]: next };
      setDrafts((prev) => ({
        ...prev,
        [activeTestId]: next,
      }));
      if (syncCloud) {
        scheduleDraftSave(activeTestId);
      }
    },
    [activeTestId, scheduleDraftSave]
  );

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_DARK, JSON.stringify(dark));
    } catch {
      // Ignore storage errors
    }
  }, [dark]);

  // Manage browser history and phone back button navigation smoothly
  const navigateTo = useCallback(
    (nextView: AppView) => {
      if (view !== nextView) {
        window.history.pushState({ view: nextView }, '', window.location.href);
      }
      setView(nextView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [view]
  );

  useEffect(() => {
    window.history.replaceState({ view }, '', window.location.href);
  }, []);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (confirmSubmitOpen) {
        setConfirmSubmitOpen(false);
        return;
      }
      if (confirmEndOpen) {
        setConfirmEndOpen(false);
        return;
      }
      if (signInModalOpen) {
        setSignInModalOpen(false);
        return;
      }
      if (referralModalOpen) {
        setReferralModalOpen(false);
        return;
      }

      if (view === 'exam') {
        setConfirmEndOpen(true);
        window.history.pushState({ view: 'exam' }, '', window.location.href);
        return;
      }

      const targetView = (event.state as { view?: AppView })?.view || 'home';
      setView(targetView);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [view, confirmSubmitOpen, confirmEndOpen, signInModalOpen, referralModalOpen]);

  // Flush pending draft saves when tab is hidden and clear timers on unmount
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        void flushDraftSave();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearDraftTimer();
    };
  }, [clearDraftTimer, flushDraftSave]);

  // Close navbar account dropdown / mobile sheet on outside click or Escape
  useEffect(() => {
    if (!accountMenuOpen) return;
    const handleMouseDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const inAccountMenu = accountMenuRef.current?.contains(target);
      const inMobileMenu = mobileAccountMenuRef.current?.contains(target);
      const inBottomAvatar = bottomAvatarBtnRef.current?.contains(target);
      if (!inAccountMenu && !inMobileMenu && !inBottomAvatar) {
        setAccountMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [accountMenuOpen]);

  // Hide top navbar and mobile floating bottom bar on scroll down and reveal on scroll up
  useEffect(() => {
    setBottomBarHidden(false);
    lastScrollYRef.current = typeof window !== 'undefined' ? window.scrollY || 0 : 0;

    if (view === 'exam') return;

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
      if (currentY <= 24) {
        setBottomBarHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }
      const delta = currentY - lastScrollYRef.current;
      if (delta > 10) {
        setBottomBarHidden(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -10) {
        setBottomBarHidden(false);
        lastScrollYRef.current = currentY;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [user, view]);

  // Persist local attempts cache only while authenticated
  useEffect(() => {
    if (!user) return;
    try {
      localStorage.setItem(`${STORAGE_LOCAL_ATTEMPTS}_${user.uid}`, JSON.stringify(attempts));
    } catch {
      // Ignore storage errors
    }
  }, [attempts, user]);

  // Capture ?ref=CODE invite parameter on mount without disrupting Stripe return params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const normalized = normalizeReferralCode(params.get('ref'));
    if (normalized) {
      setPendingReferralCode(normalized);
      setHasPendingReferral(true);
    }
    if (params.has('ref')) {
      params.delete('ref');
      const nextQuery = params.toString();
      const nextUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }
  }, []);

  // Load public payment and email configuration once
  useEffect(() => {
    void fetchPaymentConfig()
      .then((cfg) => setPaymentConfig(cfg))
      .catch(() => {
        setPaymentConfig({
          configured: false,
          publishableKey: null,
          priceCents: 200,
          currency: 'cad',
        });
      });
    void fetchEmailConfig().then((cfg) => setEmailConfig(cfg));
  }, []);

  // Firebase Auth listener + cloud profile/attempt/draft/entitlement hydration
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      clearDraftTimer();
      dirtyDraftsRef.current.clear();
      draftsHydratedRef.current = false;
      cloudDraftExistsRef.current = createEmptyExistsRecord();
      setUser(nextUser);
      setSyncError(null);

      if (!nextUser) {
        const empty = createEmptyDraftsRecord();
        draftsRef.current = empty;
        setDrafts(empty);
        setProfile(null);
        setUserRole('candidate');
        setEvaluations([]);
        setReviewError(null);
        setVocabItems([]);
        setVocabLoading(false);
        setVocabError(null);
        setEmailReportStatus('idle');
        setEmailReportMessage(null);
        setEmailPrefNotice(null);
        setAttempts([]);
        setUnlockedTestIds(new Set(FREE_TEST_IDS));
        setEntitlementsLoading(false);
        setReferralSummary(null);
        setReferralLoading(false);
        setReferralModalOpen(false);
        setReferralError(null);
        setReferralNotice(null);
        setRedeemingTestId(null);
        setCheckoutTarget(null);
        setActiveAttempt(null);
        setPendingListeningResult(null);
        setPendingReadingResult(null);
        setConfirmSubmitOpen(false);
        setConfirmEndOpen(false);
        setTimerPaused(false);
        setDrillHistory(loadLocalDrills());
        setListeningPlan(loadLocalListeningPlan());
        setReadingPlan(loadLocalReadingPlan());
        setPlanError(null);
        setReadingPlanError(null);
        setPlanLoading(false);
        setView('home');
        setAuthLoading(false);
        return;
      }

      setEntitlementsLoading(true);
      setReferralLoading(true);

      const urlParams = new URLSearchParams(window.location.search);
      const returnSessionId =
        urlParams.get('checkout') === 'complete' ? urlParams.get('session_id') : null;
      let storedPendingSessionId: string | null = null;
      try {
        const rawStored = localStorage.getItem(`ielts_pending_session_${nextUser.uid}`);
        if (rawStored && /^cs_(test|live)_[a-zA-Z0-9]+$/.test(rawStored.trim())) {
          storedPendingSessionId = rawStored.trim();
        }
      } catch {
        storedPendingSessionId = null;
      }
      const sessionToVerify =
        returnSessionId && /^cs_(test|live)_[a-zA-Z0-9]+$/.test(returnSessionId.trim())
          ? returnSessionId.trim()
          : storedPendingSessionId;
      if (returnSessionId) {
        window.history.replaceState({}, '', window.location.pathname);
      }

      // Claim pending referral BEFORE creating user profile so !exists(users/{uid}) rule holds
      const pendingRef = getPendingReferralCode();
      if (pendingRef) {
        await claimPendingReferralForNewUser(nextUser.uid, pendingRef);
        setHasPendingReferral(false);
      }

      if (auth.currentUser?.uid !== nextUser.uid) {
        return;
      }

      setVocabLoading(true);
      setPlanLoading(true);
      const [
        profileRes,
        attemptsRes,
        draftsRes,
        entitlementsRes,
        verifyRes,
        roleRes,
        evalsRes,
        vocabRes,
        drillsRes,
        referralRes,
        planRes,
        readingPlanRes,
      ] = await Promise.allSettled([
        loadOrCreateUserProfile(
          nextUser.uid,
          nextUser.displayName || 'IELTS Student',
          nextUser.email
        ),
        fetchUserAttempts(nextUser.uid),
        fetchUserDrafts(nextUser.uid),
        fetchUserEntitlements(nextUser),
        sessionToVerify
          ? verifyPaymentSession(nextUser, sessionToVerify)
          : Promise.resolve(null),
        resolveCurrentUserRole(nextUser),
        fetchCandidateEvaluations(nextUser.uid),
        fetchUserVocabulary(nextUser.uid),
        fetchUserDrills(nextUser.uid),
        fetchReferralSummary(nextUser.uid, nextUser.displayName || undefined),
        fetchListeningPlan(nextUser.uid),
        fetchReadingPlan(nextUser.uid),
      ]);

      if (auth.currentUser?.uid !== nextUser.uid) {
        return;
      }

      if (roleRes.status === 'fulfilled') {
        setUserRole(roleRes.value);
      } else {
        setUserRole('candidate');
      }
      if (evalsRes.status === 'fulfilled') {
        setEvaluations(evalsRes.value);
      }
      if (vocabRes.status === 'fulfilled') {
        setVocabItems(vocabRes.value);
        setVocabError(null);
      } else {
        setVocabError('Could not load saved vocabulary right now.');
      }
      setVocabLoading(false);

      if (drillsRes.status === 'fulfilled') {
        setDrillHistory(drillsRes.value);
      }

      if (planRes.status === 'fulfilled') {
        const cloudPlan = planRes.value;
        const localPlan = loadLocalListeningPlan();
        const cloudHasData =
          Object.keys(cloudPlan.completedTasks).length > 0 ||
          Object.keys(cloudPlan.dayNotes).length > 0 ||
          cloudPlan.day1Score !== undefined ||
          cloudPlan.day6Score !== undefined;
        const localHasData =
          Object.keys(localPlan.completedTasks).length > 0 ||
          Object.keys(localPlan.dayNotes).length > 0 ||
          localPlan.day1Score !== undefined ||
          localPlan.day6Score !== undefined;

        const canMigrateLocal =
          localPlan.ownerId === 'local' || localPlan.ownerId === nextUser.uid;
        if (!cloudHasData && localHasData && canMigrateLocal) {
          const migrated: StudyPlanProgress = {
            ...localPlan,
            ownerId: nextUser.uid,
          };
          listeningPlanRef.current = migrated;
          setListeningPlan(migrated);
          setPlanError(null);
          void saveListeningPlan(nextUser.uid, migrated).catch(() => {
            setPlanError(
              'Could not sync your 10-Day Listening Plan to cloud right now. Changes are saved on this device.'
            );
          });
        } else {
          listeningPlanRef.current = cloudPlan;
          setListeningPlan(cloudPlan);
          saveLocalListeningPlan(cloudPlan);
          setPlanError(null);
        }
      } else {
        const localPlan = loadLocalListeningPlan();
        listeningPlanRef.current = localPlan;
        setListeningPlan(localPlan);
        setPlanError('Could not sync your 10-Day Listening Plan right now. Showing local progress.');
      }

      if (readingPlanRes.status === 'fulfilled') {
        const cloudReadingPlan = readingPlanRes.value;
        const localReadingPlan = loadLocalReadingPlan();
        const cloudReadingHasData =
          Object.keys(cloudReadingPlan.completedTasks).length > 0 ||
          Object.keys(cloudReadingPlan.dayNotes).length > 0 ||
          cloudReadingPlan.day1Score !== undefined ||
          cloudReadingPlan.day6Score !== undefined;
        const localReadingHasData =
          Object.keys(localReadingPlan.completedTasks).length > 0 ||
          Object.keys(localReadingPlan.dayNotes).length > 0 ||
          localReadingPlan.day1Score !== undefined ||
          localReadingPlan.day6Score !== undefined;

        const canMigrateReadingLocal =
          localReadingPlan.ownerId === 'local' || localReadingPlan.ownerId === nextUser.uid;
        if (!cloudReadingHasData && localReadingHasData && canMigrateReadingLocal) {
          const migratedReading: StudyPlanProgress = {
            ...localReadingPlan,
            ownerId: nextUser.uid,
          };
          readingPlanRef.current = migratedReading;
          setReadingPlan(migratedReading);
          setReadingPlanError(null);
          void saveReadingPlan(nextUser.uid, migratedReading).catch(() => {
            setReadingPlanError(
              'Could not sync your 10-Day Reading Plan to cloud right now. Changes are saved on this device.'
            );
          });
        } else {
          readingPlanRef.current = cloudReadingPlan;
          setReadingPlan(cloudReadingPlan);
          saveLocalReadingPlan(cloudReadingPlan);
          setReadingPlanError(null);
        }
      } else {
        const localReadingPlan = loadLocalReadingPlan();
        readingPlanRef.current = localReadingPlan;
        setReadingPlan(localReadingPlan);
        setReadingPlanError(
          'Could not sync your 10-Day Reading Plan right now. Showing local progress.'
        );
      }
      setPlanLoading(false);

      let hadError = false;
      if (profileRes.status === 'fulfilled') {
        setProfile(profileRes.value);
      } else {
        hadError = true;
      }

      if (attemptsRes.status === 'fulfilled') {
        setAttempts(
          attemptsRes.value.sort((a, b) => b.dateIso.localeCompare(a.dateIso)).slice(0, 50)
        );
      } else {
        const fallback = readJson<ExamAttempt[]>(`${STORAGE_LOCAL_ATTEMPTS}_${nextUser.uid}`, []);
        setAttempts(fallback);
        hadError = true;
      }

      if (draftsRes.status === 'fulfilled') {
        draftsRef.current = draftsRes.value.drafts;
        cloudDraftExistsRef.current = draftsRes.value.exists;
        setDrafts(draftsRes.value.drafts);
        draftsHydratedRef.current = true;
      } else {
        hadError = true;
      }

      const nextUnlocked = new Set<TestId>(FREE_TEST_IDS);
      if (entitlementsRes.status === 'fulfilled') {
        for (const id of entitlementsRes.value.unlockedTestIds) {
          nextUnlocked.add(id);
        }
      }
      if (verifyRes.status === 'fulfilled' && verifyRes.value?.unlocked) {
        nextUnlocked.add(verifyRes.value.testId);
        try {
          localStorage.removeItem(`ielts_pending_session_${nextUser.uid}`);
        } catch {
          // Ignore storage issues
        }
      }
      if (referralRes.status === 'fulfilled') {
        setReferralSummary(referralRes.value);
        for (const unlock of referralRes.value.unlockedTests) {
          nextUnlocked.add(unlock.testId);
        }
      } else {
        setReferralSummary(createEmptyReferralSummary());
      }
      setReferralLoading(false);
      setUnlockedTestIds(nextUnlocked);
      setEntitlementsLoading(false);

      const pendingAction = pendingAuthActionRef.current;
      if (pendingAction) {
        setPendingAuthAction(null);
        setSignInModalOpen(false);
        if (FREE_TEST_IDS.has(pendingAction.testId) || nextUnlocked.has(pendingAction.testId)) {
          setActiveTestId(pendingAction.testId);
          const startMod: ModuleType =
            pendingAction.scope === 'reading'
              ? 'reading'
              : pendingAction.scope === 'writing'
              ? 'writing'
              : 'listening';
          setScope(pendingAction.scope);
          setActiveModule(startMod);
          setActivePart(1);
          setActiveQuestion(1);
          setPendingListeningResult(null);
          setPendingReadingResult(null);
          setTimeLeft(
            startMod === 'listening'
              ? LISTENING_SECONDS
              : startMod === 'reading'
              ? READING_SECONDS
              : WRITING_SECONDS
          );
          setTimerPaused(false);
          setView('exam');
        } else {
          setCheckoutTarget(pendingAction);
        }
      }

      if (hadError) {
        setSyncError('Cloud sync could not load right now. Please refresh and try again.');
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, [clearDraftTimer]);

  const handleSignIn = async () => {
    setSyncError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user') return;
      setSyncError('Google sign-in could not be completed. Please try again.');
    }
  };

  const handleSignOut = async () => {
    setSyncError(null);
    setAccountMenuOpen(false);
    try {
      await signOut(auth);
      setProfile(null);
    } catch {
      setSyncError('Sign-out failed. Please refresh and try again.');
    }
  };

  const handleUpdatePreferences = async (prefs: {
    targetBand: number;
    examDate?: string;
    emailRemindersOptIn?: boolean;
  }) => {
    if (!user) return;
    setSyncError(null);
    setEmailPrefNotice(null);
    setSavingPrefs(true);
    const nextOptIn =
      typeof prefs.emailRemindersOptIn === 'boolean'
        ? prefs.emailRemindersOptIn
        : profile?.emailRemindersOptIn;
    try {
      await updateUserPreferences(user.uid, {
        targetBand: prefs.targetBand,
        examDate: prefs.examDate,
        ...(typeof prefs.emailRemindersOptIn === 'boolean'
          ? { emailRemindersOptIn: prefs.emailRemindersOptIn }
          : {}),
      });
      setProfile((prev) =>
        prev
          ? {
              ...prev,
              targetBand: prefs.targetBand,
              examDate: prefs.examDate,
              emailRemindersOptIn: nextOptIn,
            }
          : {
              uid: user.uid,
              displayName: user.displayName || 'IELTS Student',
              email: user.email ?? undefined,
              targetBand: prefs.targetBand,
              examDate: prefs.examDate,
              emailRemindersOptIn: nextOptIn,
            }
      );
      if (typeof prefs.emailRemindersOptIn === 'boolean') {
        const syncRes = await syncEmailPreference(
          user,
          prefs.emailRemindersOptIn,
          prefs.emailRemindersOptIn
        );
        if (prefs.emailRemindersOptIn) {
          if (!syncRes.configured) {
            setEmailPrefNotice({
              kind: 'info',
              text: 'Preference saved. Email delivery activates once Resend is configured.',
            });
          } else if (syncRes.welcomed) {
            setEmailPrefNotice({
              kind: 'info',
              text: 'Reminders enabled. Check your inbox for a quick welcome note.',
            });
          } else {
            setEmailPrefNotice({
              kind: 'error',
              text: syncRes.welcomeError || 'Preference saved, but welcome email could not be delivered.',
            });
          }
        } else {
          setEmailPrefNotice({
            kind: 'info',
            text: 'Email reminders turned off.',
          });
        }
      }
    } catch {
      setSyncError('Could not save your preferences to Firebase.');
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleSendScoreEmail = useCallback(async (attempt: ExamAttempt) => {
    const currentUser = userRef.current;
    if (!currentUser || !emailConfigRef.current.configured) return;
    setEmailReportStatus('sending');
    setEmailReportMessage(null);
    const weakest = getWeakestQuestionType(attempt);
    const nextTest = getRecommendedNextTest(
      [attempt, ...attemptsRef.current.filter((a) => a.id !== attempt.id)],
      unlockedTestIdsRef.current
    );
    const res = await sendScoreSummaryEmail(currentUser, {
      testId: attempt.testId,
      overallBand: attempt.overallBand,
      targetBand: profileRef.current?.targetBand ?? 7.0,
      listeningBand: attempt.listening?.bandScore,
      readingBand: attempt.reading?.bandScore,
      weakestArea: weakest ? `${weakest.module} ${weakest.type} (${weakest.accuracy}%)` : undefined,
      nextTestTitle: nextTest?.title,
    });
    if (res.ok) {
      setEmailReportStatus('sent');
      setEmailReportMessage(null);
    } else {
      setEmailReportStatus('error');
      setEmailReportMessage(res.error || 'Could not send email report.');
    }
  }, []);

  const persistAttempt = useCallback(
    async (attempt: ExamAttempt) => {
      setEmailReportStatus('idle');
      setEmailReportMessage(null);
      setAttempts((prev) => [attempt, ...prev.filter((a) => a.id !== attempt.id)].slice(0, 50));
      if (user) {
        try {
          await saveAttemptToCloud(user.uid, attempt);
          setAttempts((prev) =>
            prev.map((a) => (a.id === attempt.id ? { ...a, synced: true } : a))
          );
          if (
            attempt.scope === 'full' ||
            attempt.scope === 'listening' ||
            attempt.scope === 'reading'
          ) {
            void qualifyReferralAfterAttempt(user.uid, attempt.id, attempt.scope)
              .then(async (qRes) => {
                if (qRes.qualified) {
                  setReferralNotice(
                    'Referral qualified! Both you and your friend earned 1 free test unlock.'
                  );
                  const refreshed = await fetchReferralSummary(
                    user.uid,
                    user.displayName || undefined
                  );
                  setReferralSummary(refreshed);
                }
              })
              .catch(() => {
                // Non-blocking qualification check
              });
          }
        } catch {
          setSyncError('Attempt saved locally, but cloud sync failed.');
        }
        if (profileRef.current?.emailRemindersOptIn && emailConfigRef.current.configured) {
          void handleSendScoreEmail(attempt);
        }
      }
    },
    [user, handleSendScoreEmail]
  );

  const handleDeleteAttempt = async (attemptId: string) => {
    setAttempts((prev) => prev.filter((a) => a.id !== attemptId));
    if (activeAttempt?.id === attemptId) {
      setActiveAttempt(null);
    }
    if (user) {
      try {
        await deleteAttemptFromCloud(user.uid, attemptId);
      } catch {
        setSyncError('Could not remove attempt from cloud storage.');
      }
    }
  };

  const finishModuleOrExam = useCallback(() => {
    setConfirmSubmitOpen(false);
    void flushDraftSave(activeTestId);
    const lMeta = getListeningMeta(activeTestId);
    const rMeta = getReadingMeta(activeTestId);

    if (activeModule === 'listening') {
      const elapsed = Math.max(1, LISTENING_SECONDS - timeLeft);
      const lResult = gradeModule(
        'listening',
        lMeta,
        activeDraft.listeningAnswers,
        activeDraft.listeningFlags,
        elapsed
      );

      // Automatically save Listening spelling mistakes to Vocabulary -> Spelling Mistakes
      if (userRef.current) {
        const spellingEntries = extractSpellingMistakes(lResult.results, 'listening').slice(0, 15);
        if (spellingEntries.length > 0) {
          const uid = userRef.current.uid;
          void (async () => {
            for (const entry of spellingEntries) {
              const key = normalizeWordKey(entry.correctWord);
              const lockKey = `sp:${key}`;
              if (
                !key ||
                savingVocabKeysRef.current.has(lockKey) ||
                vocabItemsRef.current.some(
                  (i) => isSpellingMistakeItem(i) && normalizeWordKey(i.word) === key
                )
              ) {
                continue;
              }
              savingVocabKeysRef.current.add(lockKey);
              try {
                const created = await createVocabularyItem(
                  uid,
                  buildSpellingVocabularyPayload(entry, activeTestId)
                );
                const next = [created, ...vocabItemsRef.current.filter((i) => i.id !== created.id)];
                vocabItemsRef.current = next;
                setVocabItems(next);
              } catch {
                // Silent background auto-save failure
              } finally {
                savingVocabKeysRef.current.delete(lockKey);
              }
            }
          })();
        }
      }

      if (pendingPlanMockDayRef.current !== null) {
        const targetDay = pendingPlanMockDayRef.current;
        pendingPlanMockDayRef.current = null;
        const noteLine = formatListeningMockMistakeNote({
          shortTitle: getTestInfo(activeTestId).shortTitle,
          rawScore: lResult.rawScore,
          totalQuestions: lResult.totalQuestions,
          results: lResult.results,
        });
        if (noteLine) {
          const dayKey = `day${targetDay}`;
          const prevPlan = listeningPlanRef.current;
          const nextNote = appendNoteLineWithinLimit(
            prevPlan.dayNotes[dayKey] ?? '',
            noteLine,
            1200
          );
          const nextPlan: StudyPlanProgress = {
            ...prevPlan,
            dayNotes: {
              ...prevPlan.dayNotes,
              [dayKey]: nextNote,
            },
            updatedAtIso: new Date().toISOString(),
          };
          listeningPlanRef.current = nextPlan;
          setListeningPlan(nextPlan);
          saveLocalListeningPlan(nextPlan);
          setPlanError(null);
          const currentUser = userRef.current;
          if (currentUser) {
            void saveListeningPlan(currentUser.uid, {
              ...nextPlan,
              ownerId: currentUser.uid,
            }).catch(() => {
              setPlanError(
                'Could not save your plan progress to cloud. Changes are saved on this device.'
              );
            });
          }
        }
      }

      if (scope === 'full') {
        setPendingListeningResult(lResult);
        setListeningTimeSpent(elapsed);
        setActiveModule('reading');
        setActivePart(1);
        setActiveQuestion(1);
        setTimeLeft(READING_SECONDS);
        setTimerPaused(false);
        return;
      }

      const attempt: ExamAttempt = {
        id: `att-${Date.now()}`,
        testId: activeTestId,
        dateIso: new Date().toISOString(),
        mode,
        scope: 'listening',
        listening: lResult,
        listeningAnswers: { ...activeDraft.listeningAnswers },
        overallBand: lResult.bandScore,
      };
      void persistAttempt(attempt);
      setActiveAttempt(attempt);
      setView('results');
      return;
    }

    if (activeModule === 'reading') {
      const elapsed = Math.max(1, READING_SECONDS - timeLeft);
      const rResult = gradeModule(
        'reading',
        rMeta,
        activeDraft.readingAnswers,
        activeDraft.readingFlags,
        elapsed
      );

      // Automatically save Reading spelling mistakes to Vocabulary -> Spelling Mistakes
      if (userRef.current) {
        const spellingEntries = extractSpellingMistakes(rResult.results, 'reading').slice(0, 15);
        if (spellingEntries.length > 0) {
          const uid = userRef.current.uid;
          void (async () => {
            for (const entry of spellingEntries) {
              const key = normalizeWordKey(entry.correctWord);
              const lockKey = `sp:${key}`;
              if (
                !key ||
                savingVocabKeysRef.current.has(lockKey) ||
                vocabItemsRef.current.some(
                  (i) => isSpellingMistakeItem(i) && normalizeWordKey(i.word) === key
                )
              ) {
                continue;
              }
              savingVocabKeysRef.current.add(lockKey);
              try {
                const created = await createVocabularyItem(
                  uid,
                  buildSpellingVocabularyPayload(entry, activeTestId)
                );
                const next = [created, ...vocabItemsRef.current.filter((i) => i.id !== created.id)];
                vocabItemsRef.current = next;
                setVocabItems(next);
              } catch {
                // Silent background auto-save failure
              } finally {
                savingVocabKeysRef.current.delete(lockKey);
              }
            }
          })();
        }
      }

      if (pendingPlanReadingMockDayRef.current !== null) {
        const targetDay = pendingPlanReadingMockDayRef.current;
        pendingPlanReadingMockDayRef.current = null;
        const noteLine = formatListeningMockMistakeNote({
          shortTitle: getTestInfo(activeTestId).shortTitle,
          rawScore: rResult.rawScore,
          totalQuestions: rResult.totalQuestions,
          results: rResult.results,
        });
        if (noteLine) {
          const dayKey = `day${targetDay}`;
          const prevPlan = readingPlanRef.current;
          const nextNote = appendNoteLineWithinLimit(
            prevPlan.dayNotes[dayKey] ?? '',
            noteLine,
            1200
          );
          const nextPlan: StudyPlanProgress = {
            ...prevPlan,
            dayNotes: {
              ...prevPlan.dayNotes,
              [dayKey]: nextNote,
            },
            updatedAtIso: new Date().toISOString(),
          };
          readingPlanRef.current = nextPlan;
          setReadingPlan(nextPlan);
          saveLocalReadingPlan(nextPlan);
          setReadingPlanError(null);
          const currentUser = userRef.current;
          if (currentUser) {
            void saveReadingPlan(currentUser.uid, {
              ...nextPlan,
              ownerId: currentUser.uid,
            }).catch(() => {
              setReadingPlanError(
                'Could not save your reading plan progress to cloud. Changes are saved on this device.'
              );
            });
          }
        }
      }

      if (scope === 'full') {
        const lResult =
          pendingListeningResult ??
          gradeModule(
            'listening',
            lMeta,
            activeDraft.listeningAnswers,
            activeDraft.listeningFlags,
            listeningTimeSpent
          );

        if (activeTestInfo.hasWriting) {
          setPendingListeningResult(lResult);
          setPendingReadingResult(rResult);
          setActiveModule('writing');
          setTimeLeft(WRITING_SECONDS);
          setTimerPaused(false);
          return;
        }

        const overallBand = roundIeltsBand((lResult.bandScore + rResult.bandScore) / 2);
        const attempt: ExamAttempt = {
          id: `att-${Date.now()}`,
          testId: activeTestId,
          dateIso: new Date().toISOString(),
          mode,
          scope: 'full',
          listening: lResult,
          reading: rResult,
          listeningAnswers: { ...activeDraft.listeningAnswers },
          readingAnswers: { ...activeDraft.readingAnswers },
          ...(activeDraft.readingHighlights.length > 0
            ? { readingHighlights: [...activeDraft.readingHighlights] }
            : {}),
          overallBand,
        };
        void persistAttempt(attempt);
        if (activeDraft.readingHighlights.length > 0) {
          const cleared = { ...draftsRef.current[activeTestId], readingHighlights: [] };
          draftsRef.current = { ...draftsRef.current, [activeTestId]: cleared };
          setDrafts((prev) => ({ ...prev, [activeTestId]: cleared }));
        }
        setActiveAttempt(attempt);
        setPendingListeningResult(null);
        setPendingReadingResult(null);
        setView('results');
        return;
      }

      const attempt: ExamAttempt = {
        id: `att-${Date.now()}`,
        testId: activeTestId,
        dateIso: new Date().toISOString(),
        mode,
        scope: 'reading',
        reading: rResult,
        readingAnswers: { ...activeDraft.readingAnswers },
        ...(activeDraft.readingHighlights.length > 0
          ? { readingHighlights: [...activeDraft.readingHighlights] }
          : {}),
        overallBand: rResult.bandScore,
      };
      void persistAttempt(attempt);
      if (activeDraft.readingHighlights.length > 0) {
        const cleared = { ...draftsRef.current[activeTestId], readingHighlights: [] };
        draftsRef.current = { ...draftsRef.current, [activeTestId]: cleared };
        setDrafts((prev) => ({ ...prev, [activeTestId]: cleared }));
      }
      setActiveAttempt(attempt);
      setView('results');
      return;
    }

    // Submitting Writing
    if (scope === 'full') {
      const lResult =
        pendingListeningResult ??
        gradeModule(
          'listening',
          lMeta,
          activeDraft.listeningAnswers,
          activeDraft.listeningFlags,
          listeningTimeSpent
        );
      const rResult =
        pendingReadingResult ??
        gradeModule('reading', rMeta, activeDraft.readingAnswers, activeDraft.readingFlags, 0);
      const overallBand = roundIeltsBand((lResult.bandScore + rResult.bandScore) / 2);
      const attempt: ExamAttempt = {
        id: `att-${Date.now()}`,
        testId: activeTestId,
        dateIso: new Date().toISOString(),
        mode,
        scope: 'full',
        listening: lResult,
        reading: rResult,
        listeningAnswers: { ...activeDraft.listeningAnswers },
        readingAnswers: { ...activeDraft.readingAnswers },
        writingTask1: activeDraft.writingTask1,
        writingTask2: activeDraft.writingTask2,
        ...(activeDraft.readingHighlights.length > 0
          ? { readingHighlights: [...activeDraft.readingHighlights] }
          : {}),
        overallBand,
      };
      void persistAttempt(attempt);
      if (activeDraft.readingHighlights.length > 0) {
        const cleared = { ...draftsRef.current[activeTestId], readingHighlights: [] };
        draftsRef.current = { ...draftsRef.current, [activeTestId]: cleared };
        setDrafts((prev) => ({ ...prev, [activeTestId]: cleared }));
      }
      setActiveAttempt(attempt);
      setPendingListeningResult(null);
      setPendingReadingResult(null);
      setView('results');
      return;
    }

    const attempt: ExamAttempt = {
      id: `att-${Date.now()}`,
      testId: activeTestId,
      dateIso: new Date().toISOString(),
      mode,
      scope: 'writing',
      writingTask1: activeDraft.writingTask1,
      writingTask2: activeDraft.writingTask2,
      overallBand: 0,
    };
    void persistAttempt(attempt);
    setActiveAttempt(attempt);
    setView('results');
  }, [
    activeDraft,
    activeModule,
    activeTestId,
    activeTestInfo.hasWriting,
    flushDraftSave,
    listeningTimeSpent,
    mode,
    pendingListeningResult,
    pendingReadingResult,
    persistAttempt,
    scope,
    timeLeft,
  ]);

  // Countdown timer tick
  useEffect(() => {
    if (view !== 'exam' || timerPaused) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [view, timerPaused]);

  // Auto-submit when strict timer reaches 00:00
  useEffect(() => {
    if (view === 'exam' && mode === 'exam' && timeLeft === 0) {
      finishModuleOrExam();
    }
  }, [view, mode, timeLeft, finishModuleOrExam]);

  const launchExamSession = (testId: TestId, nextScope: ExamScope, fresh = false) => {
    setActiveTestId(testId);
    if (fresh) {
      if (nextScope === 'full') {
        const empty = createEmptyDraft();
        draftsRef.current = { ...draftsRef.current, [testId]: empty };
        setDrafts((prev) => ({
          ...prev,
          [testId]: empty,
        }));
        void removeDraftFromDb(testId);
      } else {
        const updated: TestDraft = {
          ...draftsRef.current[testId],
          ...(nextScope === 'listening' ? { listeningAnswers: {}, listeningFlags: {} } : {}),
          ...(nextScope === 'reading'
            ? { readingAnswers: {}, readingFlags: {}, readingHighlights: [] }
            : {}),
          ...(nextScope === 'writing' ? { writingTask1: '', writingTask2: '' } : {}),
        };
        draftsRef.current = { ...draftsRef.current, [testId]: updated };
        setDrafts((prev) => ({
          ...prev,
          [testId]: updated,
        }));
        scheduleDraftSave(testId);
      }
    }
    const startMod: ModuleType =
      nextScope === 'reading' ? 'reading' : nextScope === 'writing' ? 'writing' : 'listening';
    setScope(nextScope);
    setActiveModule(startMod);
    setActivePart(1);
    setActiveQuestion(1);
    setPendingListeningResult(null);
    setPendingReadingResult(null);
    setTimeLeft(
      startMod === 'listening'
        ? LISTENING_SECONDS
        : startMod === 'reading'
        ? READING_SECONDS
        : WRITING_SECONDS
    );
    setTimerPaused(false);
    setView('exam');
  };

  const recommendedNextTest = useMemo(
    () => getRecommendedNextTest(attempts, unlockedTestIds),
    [attempts, unlockedTestIds]
  );

  const startExam = (testId: TestId, nextScope: ExamScope, fresh = false) => {
    if (!user) {
      setSyncError(null);
      setPendingAuthAction({ testId, scope: nextScope, fresh });
      setSignInModalOpen(true);
      return;
    }
    if (FREE_TEST_IDS.has(testId)) {
      const alreadyCompletedFree = attempts.some((a) => a.testId === testId);
      const hasLockedRecommended =
        recommendedNextTest !== null && !unlockedTestIds.has(recommendedNextTest.id);
      if (alreadyCompletedFree && hasLockedRecommended && !entitlementsLoading) {
        setRetakePrompt({ testId, scope: nextScope, fresh });
        return;
      }
      launchExamSession(testId, nextScope, fresh);
      return;
    }
    if (entitlementsLoading) {
      return;
    }
    if (!unlockedTestIds.has(testId)) {
      setCheckoutTarget({ testId, scope: nextScope, fresh });
      return;
    }
    launchExamSession(testId, nextScope, fresh);
  };

  const handleRequestUnlock = (testId: TestId, nextScope: ExamScope) => {
    if (!user) {
      setSyncError(null);
      setPendingAuthAction({ testId, scope: nextScope, fresh: false });
      setSignInModalOpen(true);
      return;
    }
    if (FREE_TEST_IDS.has(testId) || unlockedTestIds.has(testId)) {
      launchExamSession(testId, nextScope, false);
      return;
    }
    setCheckoutTarget({ testId, scope: nextScope, fresh: false });
  };

  const handleOpenReferral = useCallback(() => {
    const currentUser = userRef.current;
    if (!currentUser) {
      setSignInModalOpen(true);
      return;
    }
    setReferralError(null);
    setReferralModalOpen(true);
    setReferralLoading(true);
    void fetchReferralSummary(currentUser.uid, currentUser.displayName || undefined)
      .then((summary) => {
        setReferralSummary(summary);
      })
      .catch(() => {
        setReferralError('Could not load your referral status right now.');
      })
      .finally(() => {
        setReferralLoading(false);
      });
  }, []);

  const handleRedeemReferral = async (
    testId: TestId,
    launchAfter?: { scope: ExamScope; fresh: boolean }
  ) => {
    const currentUser = userRef.current;
    const summary = referralSummaryRef.current;
    if (!currentUser || !summary) return;

    setReferralError(null);
    setRedeemingTestId(testId);
    try {
      await redeemReferralCredit(currentUser.uid, testId, summary);
      setUnlockedTestIds((prev) => {
        const next = new Set(prev);
        next.add(testId);
        return next;
      });
      const refreshed = await fetchReferralSummary(
        currentUser.uid,
        currentUser.displayName || undefined
      );
      setReferralSummary(refreshed);
      setReferralNotice(
        `${getTestInfo(testId).shortTitle} unlocked for free using your referral credit!`
      );
      if (launchAfter) {
        setCheckoutTarget(null);
        launchExamSession(testId, launchAfter.scope, launchAfter.fresh);
      } else {
        setReferralModalOpen(false);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not apply referral credit.';
      setReferralError(msg);
      throw err;
    } finally {
      setRedeemingTestId(null);
    }
  };

  const handleResetTestDraft = (testId: TestId) => {
    const empty = createEmptyDraft();
    draftsRef.current = { ...draftsRef.current, [testId]: empty };
    setDrafts((prev) => ({
      ...prev,
      [testId]: empty,
    }));
    void removeDraftFromDb(testId);
  };

  const handleSelectQuestion = (num: number) => {
    setActiveQuestion(num);
    if (activeModule === 'listening') {
      const part = num <= 10 ? 1 : num <= 20 ? 2 : num <= 30 ? 3 : 4;
      setActivePart(part);
    } else if (activeModule === 'reading') {
      const section = num <= 14 ? 1 : num <= 27 ? 2 : 3;
      setActivePart(section);
    }
    window.setTimeout(() => {
      const el = document.getElementById(`q-input-${num}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (el instanceof HTMLInputElement) el.focus();
      }
    }, 60);
  };

  const handleSelectPart = (part: number) => {
    setActivePart(part);
    if (activeModule === 'listening') {
      setActiveQuestion((part - 1) * 10 + 1);
    } else if (activeModule === 'reading') {
      setActiveQuestion(part === 1 ? 1 : part === 2 ? 15 : 28);
    }
  };

  const currentAnswers =
    activeModule === 'listening' ? activeDraft.listeningAnswers : activeDraft.readingAnswers;
  const currentFlags =
    activeModule === 'listening' ? activeDraft.listeningFlags : activeDraft.readingFlags;

  const answeredCount = useMemo(() => {
    if (activeModule === 'writing') return 0;
    let count = 0;
    for (let i = 1; i <= 40; i++) {
      if ((currentAnswers[i] ?? '').trim().length > 0) count++;
    }
    return count;
  }, [activeModule, currentAnswers]);

  const draftStatusByTest = useMemo(() => {
    const status = {} as Record<TestId, { listening: boolean; reading: boolean; writing: boolean }>;
    for (const id of ALL_TEST_IDS) {
      const d = drafts[id];
      const info = getTestInfo(id);
      status[id] = {
        listening: Object.values(d.listeningAnswers).some((v) => v.trim().length > 0),
        reading: Object.values(d.readingAnswers).some((v) => v.trim().length > 0),
        writing:
          info.hasWriting &&
          (d.writingTask1.trim().length > 0 || d.writingTask2.trim().length > 0),
      };
    }
    return status;
  }, [drafts]);

  const evaluationsByAttempt = useMemo(() => {
    const map: Record<string, EvaluationRecord> = {};
    for (const ev of evaluations) {
      map[ev.attemptId] = ev;
    }
    return map;
  }, [evaluations]);

  const isStaff = userRole === 'examiner' || userRole === 'admin';

  const handleEvaluateWithAi = async (attempt: ExamAttempt) => {
    if (!user) return;
    setAiEvaluating(true);
    setReviewError(null);
    try {
      const res = await evaluateWritingWithAi(
        user,
        attempt.writingTask1,
        attempt.writingTask2,
        attempt.id,
        attempt.testId
      );
      const evalId = `eval-ai-${attempt.id}`;
      const aiEval: EvaluationRecord = {
        id: evalId,
        candidateId: user.uid,
        candidateName: profile?.displayName || user.displayName || 'IELTS Candidate',
        attemptId: attempt.id,
        testId: attempt.testId,
        module: 'writing',
        status: 'scored',
        writingTask1: attempt.writingTask1 || '',
        writingTask2: attempt.writingTask2 || '',
        task1Words: countWords(attempt.writingTask1 || ''),
        task2Words: countWords(attempt.writingTask2 || ''),
        assignedExaminerName: 'Gemini AI Examiner',
        overallBand: res.overallBand ?? 6.5,
        overallComment: res.overallComment ?? 'AI evaluation completed successfully.',
        task1Score: res.task1Score,
        task2Score: res.task2Score,
        scoredAtIso: new Date().toISOString(),
        createdAtIso: new Date().toISOString(),
      };
      setEvaluations((prev) => [aiEval, ...prev.filter((e) => e.id !== aiEval.id)]);
    } catch (err) {
      setReviewError(err instanceof Error ? err.message : 'Could not complete AI evaluation.');
    } finally {
      setAiEvaluating(false);
    }
  };

  const handleStartWritingExaminerCheckout = (attempt: ExamAttempt) => {
    if (!user) return;
    setReviewError(null);
    setWritingCheckoutAttempt(attempt);
  };

  const handleWritingReviewPaid = async (attempt: ExamAttempt) => {
    if (!user) return;
    setSubmittingReview(true);
    setReviewError(null);
    try {
      const created = await submitWritingForEvaluation(
        user,
        attempt,
        profile?.displayName || user.displayName || 'IELTS Candidate'
      );
      setEvaluations((prev) => [created, ...prev.filter((e) => e.id !== created.id)]);
      setWritingCheckoutAttempt(null);
    } catch (subErr) {
      const message =
        subErr instanceof Error ? subErr.message : 'Unable to submit Writing for examiner review.';
      setReviewError(message);
      throw new Error(message);
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleWithdrawEvaluation = async (evalId: string) => {
    setSubmittingReview(true);
    setReviewError(null);
    try {
      await withdrawEvaluation(evalId);
      setEvaluations((prev) => prev.filter((e) => e.id !== evalId));
    } catch {
      setReviewError('Could not withdraw this submission right now.');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleAddVocabularyWord = useCallback(
    async (payload: SaveVocabularyPayload): Promise<'saved' | 'exists' | 'error'> => {
      const currentUser = userRef.current;
      if (!currentUser) return 'error';
      const cleanedWord = payload.word.replace(/\s+/g, ' ').trim();
      if (!cleanedWord) return 'error';
      const key = normalizeWordKey(cleanedWord);
      const isSpelling = isSpellingMistakeItem({ passageTitle: payload.passageTitle });
      const lockKey = `${isSpelling ? 'sp' : 'vb'}:${key}`;
      if (
        savingVocabKeysRef.current.has(lockKey) ||
        vocabItemsRef.current.some(
          (item) =>
            isSpellingMistakeItem(item) === isSpelling &&
            normalizeWordKey(item.word) === key
        )
      ) {
        return 'exists';
      }
      savingVocabKeysRef.current.add(lockKey);
      setVocabError(null);
      try {
        const created = await createVocabularyItem(currentUser.uid, {
          ...payload,
          word: cleanedWord,
        });
        const next = [created, ...vocabItemsRef.current.filter((i) => i.id !== created.id)];
        vocabItemsRef.current = next;
        setVocabItems(next);
        return 'saved';
      } catch {
        setVocabError('Could not save this vocabulary word. Please check your connection.');
        return 'error';
      } finally {
        savingVocabKeysRef.current.delete(lockKey);
      }
    },
    []
  );

  const handleUpdateVocabularyWord = useCallback(
    async (wordId: string, updates: { word: string; meaning: string; context: string }) => {
      const currentUser = userRef.current;
      if (!currentUser) return;
      setVocabError(null);
      try {
        await updateVocabularyCard(currentUser.uid, wordId, updates);
        const nowIso = new Date().toISOString();
        setVocabItems((prev) =>
          prev.map((item) =>
            item.id === wordId
              ? {
                  ...item,
                  word: updates.word.trim().slice(0, 120),
                  meaning: updates.meaning.trim().slice(0, 600),
                  context: updates.context.trim().slice(0, 500),
                  updatedAtIso: nowIso,
                }
              : item
          )
        );
      } catch {
        setVocabError('Could not update this vocabulary word.');
      }
    },
    []
  );

  const handleReviewVocabularyWord = useCallback(
    async (item: VocabularyItem, nextStatus: VocabularyStatus, meaningUpdate?: string) => {
      const currentUser = userRef.current;
      if (!currentUser) return;
      const nextCount = Math.min(10000, item.reviewCount + 1);
      setVocabError(null);
      try {
        await recordVocabularyReview(
          currentUser.uid,
          item.id,
          nextStatus,
          nextCount,
          meaningUpdate
        );
        const nowIso = new Date().toISOString();
        setVocabItems((prev) =>
          prev.map((entry) =>
            entry.id === item.id
              ? {
                  ...entry,
                  status: nextStatus,
                  reviewCount: nextCount,
                  meaning:
                    typeof meaningUpdate === 'string'
                      ? meaningUpdate.trim().slice(0, 600)
                      : entry.meaning,
                  lastReviewedAtIso: nowIso,
                  updatedAtIso: nowIso,
                }
              : entry
          )
        );
      } catch {
        setVocabError('Could not record your flashcard review.');
      }
    },
    []
  );

  const handleDeleteVocabularyWord = useCallback(async (wordId: string) => {
    const currentUser = userRef.current;
    if (!currentUser) return;
    setVocabError(null);
    try {
      await deleteVocabularyItem(currentUser.uid, wordId);
      setVocabItems((prev) => prev.filter((item) => item.id !== wordId));
    } catch {
      setVocabError('Could not delete this vocabulary word.');
    }
  }, []);

  const handleUpdateListeningPlan = useCallback((next: StudyPlanProgress) => {
    listeningPlanRef.current = next;
    setListeningPlan(next);
    saveLocalListeningPlan(next);
    setPlanError(null);
    const currentUser = userRef.current;
    if (!currentUser) return;
    void saveListeningPlan(currentUser.uid, { ...next, ownerId: currentUser.uid }).catch(() => {
      setPlanError('Could not save your plan progress to cloud. Changes are saved on this device.');
    });
  }, []);

  const handleResetListeningPlan = useCallback(() => {
    const currentUser = userRef.current;
    const empty = createEmptyListeningPlan(currentUser?.uid ?? 'local');
    listeningPlanRef.current = empty;
    setListeningPlan(empty);
    saveLocalListeningPlan(empty);
    setPlanError(null);
    if (!currentUser) return;
    void saveListeningPlan(currentUser.uid, empty).catch(() => {
      setPlanError('Could not reset cloud plan progress right now.');
    });
  }, []);

  const handleUpdateReadingPlan = useCallback((next: StudyPlanProgress) => {
    readingPlanRef.current = next;
    setReadingPlan(next);
    saveLocalReadingPlan(next);
    setReadingPlanError(null);
    const currentUser = userRef.current;
    if (!currentUser) return;
    void saveReadingPlan(currentUser.uid, { ...next, ownerId: currentUser.uid }).catch(() => {
      setReadingPlanError(
        'Could not save your reading plan progress to cloud. Changes are saved on this device.'
      );
    });
  }, []);

  const handleResetReadingPlan = useCallback(() => {
    const currentUser = userRef.current;
    const empty = createEmptyReadingPlan(currentUser?.uid ?? 'local');
    readingPlanRef.current = empty;
    setReadingPlan(empty);
    saveLocalReadingPlan(empty);
    setReadingPlanError(null);
    if (!currentUser) return;
    void saveReadingPlan(currentUser.uid, empty).catch(() => {
      setReadingPlanError('Could not reset cloud reading plan progress right now.');
    });
  }, []);

  const handleSaveDrill = useCallback(async (payload: SaveDrillPayload) => {
    const currentUser = userRef.current;
    if (!currentUser) {
      const localRecord: DrillRecord = {
        id: `local-drill-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        ownerId: 'guest',
        ...payload,
        createdAtIso: new Date().toISOString(),
      };
      setDrillHistory((prev) => {
        const next = [localRecord, ...prev].slice(0, 100);
        saveLocalDrills(next);
        return next;
      });
      return;
    }
    const created = await createDrillRecord(currentUser.uid, payload);
    setDrillHistory((prev) => [created, ...prev].slice(0, 100));
  }, []);

  const cycleFontScale = () => {
    setFontScale((prev) => (prev === 'sm' ? 'md' : prev === 'md' ? 'lg' : 'sm'));
  };

  const isUrgent = timeLeft <= 300;
  const submitButtonLabel =
    activeModule === 'listening' && scope === 'full'
      ? 'Finish Listening'
      : activeModule === 'reading' && scope === 'full' && activeTestInfo.hasWriting
      ? 'Continue to Writing'
      : 'Submit Test';

  return (
    <div
      className={`${
        view === 'exam' && Boolean(user)
          ? 'h-dvh overflow-hidden'
          : user
          ? 'min-h-screen pb-24 md:pb-0'
          : 'min-h-screen'
      } bg-[#f6f7f9] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col`}
    >
      {/* Top Bar */}
      {view !== 'exam' || !user ? (
        <header
          className={`sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-6 shrink-0 transition-transform duration-300 ease-out will-change-transform ${
            bottomBarHidden && !accountMenuOpen ? '-translate-y-full' : 'translate-y-0'
          }`}
        >
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
          >
            IELTS Simulator
          </button>

          {user && (
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  view === 'home'
                    ? 'text-[#1e3a5f] dark:text-sky-400 font-semibold'
                    : 'hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => navigateTo('plan')}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  view === 'plan'
                    ? 'text-[#1e3a5f] dark:text-sky-400 font-semibold'
                    : 'hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Plan
              </button>
              <button
                type="button"
                onClick={() => navigateTo('vocabulary')}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  view === 'vocabulary'
                    ? 'text-[#1e3a5f] dark:text-sky-400 font-semibold'
                    : 'hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Vocabulary
              </button>
              {attempts.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveAttempt(attempts[0]);
                    setReviewError(null);
                    setEmailReportStatus('idle');
                    setEmailReportMessage(null);
                    navigateTo('results');
                  }}
                  className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
                >
                  Latest Report
                </button>
              )}
              {isStaff && (
                <button
                  type="button"
                  onClick={() => navigateTo('examiner')}
                  className={`transition-colors whitespace-nowrap shrink-0 ${
                    view === 'examiner'
                      ? 'text-[#1e3a5f] dark:text-sky-400 font-semibold'
                      : 'hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  Examiner Desk
                </button>
              )}
              <button
                type="button"
                onClick={handleOpenReferral}
                className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Gift className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {referralSummary && referralSummary.usableCredits > 0
                    ? `Refer a Friend (${referralSummary.usableCredits} Free)`
                    : 'Refer a Friend'}
                </span>
              </button>
            </nav>
          )}

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {user ? (
              <div className="hidden md:block relative" ref={accountMenuRef}>
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((open) => !open)}
                  aria-expanded={accountMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-2 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Account avatar'}
                      referrerPolicy="no-referrer"
                      className="w-6 h-6 rounded-full border border-slate-200 dark:border-slate-700 shrink-0"
                    />
                  ) : (
                    <span className="w-6 h-6 rounded-full bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 font-semibold text-xs flex items-center justify-center shrink-0">
                      {(profile?.displayName || user.displayName || user.email || 'U').slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <span className="hidden sm:inline text-xs font-medium text-slate-700 dark:text-slate-200 max-w-[130px] truncate">
                    {profile?.displayName || user.displayName || 'Account'}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
                </button>

                {accountMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Account settings"
                    className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl p-4 space-y-4 z-50"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt={user.displayName || 'Account avatar'}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 font-semibold text-sm flex items-center justify-center shrink-0">
                          {(profile?.displayName || user.displayName || user.email || 'U').slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {profile?.displayName || user.displayName || 'IELTS Student'}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate flex items-center gap-1.5">
                          <Cloud className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          <span className="truncate">{user.email || 'Cloud sync enabled'}</span>
                        </p>
                        {isStaff && (
                          <p className="text-[11px] font-semibold text-[#1e3a5f] dark:text-sky-400 mt-0.5 capitalize">
                            {userRole === 'admin' ? 'Admin · Examiner access' : 'Verified Examiner'}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <label className="space-y-1">
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          Target Band {savingPrefs ? '(Saving...)' : ''}
                        </span>
                        <select
                          value={profile?.targetBand ?? 7.0}
                          onChange={(e) =>
                            void handleUpdatePreferences({
                              targetBand: Number(e.target.value),
                              examDate: profile?.examDate ?? '',
                            })
                          }
                          className="w-full px-2.5 py-1.5 text-xs font-mono font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        >
                          {BAND_TARGETS.map((b) => (
                            <option key={b} value={b}>
                              Band {b.toFixed(1)}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="space-y-1">
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          Exam Date
                        </span>
                        <input
                          type="date"
                          value={profile?.examDate || ''}
                          onChange={(e) =>
                            void handleUpdatePreferences({
                              targetBand: profile?.targetBand ?? 7.0,
                              examDate: e.target.value,
                            })
                          }
                          className="w-full px-2 py-1.5 text-xs font-mono rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        />
                      </label>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                      <label className="flex items-start gap-2.5 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={Boolean(profile?.emailRemindersOptIn)}
                          disabled={savingPrefs}
                          onChange={(e) =>
                            void handleUpdatePreferences({
                              targetBand: profile?.targetBand ?? 7.0,
                              examDate: profile?.examDate ?? '',
                              emailRemindersOptIn: e.target.checked,
                            })
                          }
                          className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 dark:border-slate-600 text-[#1e3a5f] focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30"
                        />
                        <span className="space-y-0.5">
                          <span className="block text-xs font-medium text-slate-800 dark:text-slate-200 leading-snug">
                            Email me study reminders &amp; score reports
                          </span>
                          <span className="block text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                            Receive score summaries and occasional study nudges.
                          </span>
                        </span>
                      </label>
                      {emailPrefNotice && (
                        <p
                          className={`text-[11px] pl-6 ${
                            emailPrefNotice.kind === 'error'
                              ? 'text-amber-700 dark:text-amber-400'
                              : 'text-emerald-700 dark:text-emerald-400'
                          }`}
                        >
                          {emailPrefNotice.text}
                        </p>
                      )}
                    </div>

                    {syncError && (
                      <p className="text-xs text-rose-700 dark:text-rose-400">
                        {syncError}
                      </p>
                    )}

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => void handleSignOut()}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => {
                  setPendingAuthAction(null);
                  setSignInModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#1e3a5f] hover:bg-[#162d4b] text-white dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{authLoading ? 'Loading...' : 'Sign In'}</span>
              </button>
            )}
          </div>
        </header>
      ) : (
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-2.5 sm:px-5 h-11 sm:h-14 flex items-center justify-between gap-1.5 sm:gap-4 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                void flushDraftSave(activeTestId);
                setView('home');
              }}
              className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 hover:underline"
            >
              <span className="sm:hidden">{activeTestInfo.shortTitle}</span>
              <span className="hidden sm:inline">{activeTestInfo.title}</span>
            </button>
            <span className="hidden min-[430px]:inline text-xs text-slate-400 dark:text-slate-500">·</span>
            <span className="hidden min-[430px]:inline text-[11px] sm:text-xs font-medium text-slate-600 dark:text-slate-300 capitalize truncate">
              {activeModule === 'writing'
                ? 'Writing'
                : (
                  <>
                    <span className="sm:hidden">{answeredCount}/40</span>
                    <span className="hidden sm:inline">{activeModule} ({answeredCount}/40 answered)</span>
                  </>
                )}
            </span>
          </div>

          <div
            className={`inline-flex items-center gap-1 sm:gap-2 font-mono text-[11px] sm:text-sm font-semibold tabular-nums px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-md border transition-colors duration-300 shrink-0 ${
              isUrgent
                ? `bg-rose-50 border-rose-300 text-rose-700 dark:bg-rose-950/60 dark:border-rose-800 dark:text-rose-300${
                    timerPaused ? '' : ' anim-timer-urgent'
                  }`
                : 'bg-slate-50 border-slate-200 text-slate-900 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100'
            }`}
          >
            <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            <span>{formatTime(timeLeft)}</span>
            {mode === 'practice' && (
              <button
                type="button"
                onClick={() => setTimerPaused((p) => !p)}
                aria-label={timerPaused ? 'Resume timer' : 'Pause timer'}
                className="p-0.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                {timerPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={cycleFontScale}
              aria-label={`Change font size (current ${fontScale})`}
              className="inline-flex items-center justify-center gap-1 h-7 sm:h-8 px-1.5 sm:px-2.5 text-[11px] sm:text-xs font-mono font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Type className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden min-[380px]:inline uppercase">{fontScale}</span>
            </button>
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 p-1 sm:p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setConfirmEndOpen(true)}
              aria-label="End Exam"
              className="inline-flex items-center justify-center gap-1 h-7 sm:h-8 px-2 sm:px-3 text-[11px] sm:text-xs font-semibold rounded-md border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 bg-rose-50/70 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/50 transition-colors whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden min-[360px]:inline sm:hidden">End</span>
              <span className="hidden sm:inline">End Exam</span>
            </button>
            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="h-7 sm:h-8 px-2.5 sm:px-3.5 text-[11px] sm:text-xs font-semibold rounded-md bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">
                {submitButtonLabel === 'Continue to Writing'
                  ? 'Writing →'
                  : submitButtonLabel === 'Finish Listening'
                  ? 'Reading →'
                  : 'Submit'}
              </span>
              <span className="hidden sm:inline">{submitButtonLabel}</span>
            </button>
          </div>
        </header>
      )}

      {/* Main Content */}
      {view === 'home' && (
        <div className="flex-1 anim-page-enter">
          <DashboardView
            isSignedIn={Boolean(user)}
            profile={profile}
            syncError={syncError}
            mode={mode}
            attempts={attempts}
            evaluationsByAttempt={evaluationsByAttempt}
            draftStatusByTest={draftStatusByTest}
            unlockedTestIds={unlockedTestIds}
            entitlementsLoading={entitlementsLoading}
            priceCents={paymentConfig?.priceCents ?? 200}
            referralSummary={referralSummary}
            referralNotice={referralNotice}
            onDismissReferralNotice={() => setReferralNotice(null)}
            onOpenReferral={handleOpenReferral}
            onModeChange={setMode}
            onStartExam={(testId, nextScope) => {
              pendingPlanMockDayRef.current = null;
              pendingPlanReadingMockDayRef.current = null;
              startExam(testId, nextScope, false);
            }}
            onUnlockTest={handleRequestUnlock}
            onViewAttempt={(attempt) => {
              setActiveAttempt(attempt);
              setReviewError(null);
              setEmailReportStatus('idle');
              setEmailReportMessage(null);
              setView('results');
            }}
            onDeleteAttempt={(id) => void handleDeleteAttempt(id)}
            onResetTestDraft={handleResetTestDraft}
          />
        </div>
      )}

      {view === 'exam' && Boolean(user) && (FREE_TEST_IDS.has(activeTestId) || unlockedTestIds.has(activeTestId)) && (
        <div key={activeModule} className="flex-1 flex flex-col min-h-0 overflow-hidden anim-page-enter">
          {activeModule === 'listening' ? (
            <div className="flex-1 overflow-y-auto exam-scroll">
              <Suspense fallback={<ViewSkeleton variant="listening" />}>
                <ListeningExam
                testId={activeTestId}
                activePart={activePart}
                activeQuestion={activeQuestion}
                answers={activeDraft.listeningAnswers}
                flagged={activeDraft.listeningFlags}
                fontScale={fontScale}
                onPartChange={handleSelectPart}
                onFocusQuestion={setActiveQuestion}
                onAnswerChange={(num, val) =>
                  updateActiveDraft((prev) => ({
                    ...prev,
                    listeningAnswers: { ...prev.listeningAnswers, [num]: val },
                  }))
                }
                onToggleFlag={(num) =>
                  updateActiveDraft((prev) => ({
                    ...prev,
                    listeningFlags: {
                      ...prev.listeningFlags,
                      [num]: !prev.listeningFlags[num],
                    },
                  }))
                }
                onSaveWord={handleAddVocabularyWord}
                />
              </Suspense>
            </div>
          ) : activeModule === 'reading' ? (
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
              <Suspense fallback={<ViewSkeleton variant="reading" />}>
                <ReadingExam
                testId={activeTestId}
                activeSection={activePart}
                activeQuestion={activeQuestion}
                answers={activeDraft.readingAnswers}
                flagged={activeDraft.readingFlags}
                notes={activeDraft.readingNotes}
                highlights={activeDraft.readingHighlights}
                fontScale={fontScale}
                onFocusQuestion={setActiveQuestion}
                onAnswerChange={(num, val) =>
                  updateActiveDraft((prev) => ({
                    ...prev,
                    readingAnswers: { ...prev.readingAnswers, [num]: val },
                  }))
                }
                onToggleFlag={(num) =>
                  updateActiveDraft((prev) => ({
                    ...prev,
                    readingFlags: {
                      ...prev.readingFlags,
                      [num]: !prev.readingFlags[num],
                    },
                  }))
                }
                onNotesChange={(val) =>
                  updateActiveDraft((prev) => ({ ...prev, readingNotes: val }))
                }
                onAddHighlight={(h) =>
                  updateActiveDraft(
                    (prev) => ({
                      ...prev,
                      readingHighlights: [...prev.readingHighlights, h],
                    }),
                    false
                  )
                }
                onRemoveHighlight={(id) =>
                  updateActiveDraft(
                    (prev) => ({
                      ...prev,
                      readingHighlights: prev.readingHighlights.filter((item) => item.id !== id),
                    }),
                    false
                  )
                }
                onClearPassageHighlights={(passageId) =>
                  updateActiveDraft(
                    (prev) => ({
                      ...prev,
                      readingHighlights: prev.readingHighlights.filter(
                        (item) => item.passageId !== passageId
                      ),
                    }),
                    false
                  )
                }
                onSaveWord={handleAddVocabularyWord}
                />
              </Suspense>
            </div>
          ) : (
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
              <Suspense fallback={<ViewSkeleton variant="writing" />}>
                <WritingExam
                testId={activeTestId}
                task1Text={activeDraft.writingTask1}
                task2Text={activeDraft.writingTask2}
                fontScale={fontScale}
                onTask1Change={(val) =>
                  updateActiveDraft((prev) => ({ ...prev, writingTask1: val }))
                }
                onTask2Change={(val) =>
                  updateActiveDraft((prev) => ({ ...prev, writingTask2: val }))
                }
                />
              </Suspense>
            </div>
          )}

          {activeModule !== 'writing' && (
            <NavigatorBar
              module={activeModule}
              activePart={activePart}
              activeQuestion={activeQuestion}
              answers={currentAnswers}
              flagged={currentFlags}
              onSelectPart={handleSelectPart}
              onSelectQuestion={handleSelectQuestion}
              onToggleFlag={(num) => {
                if (activeModule === 'listening') {
                  updateActiveDraft((prev) => ({
                    ...prev,
                    listeningFlags: {
                      ...prev.listeningFlags,
                      [num]: !prev.listeningFlags[num],
                    },
                  }));
                } else {
                  updateActiveDraft((prev) => ({
                    ...prev,
                    readingFlags: {
                      ...prev.readingFlags,
                      [num]: !prev.readingFlags[num],
                    },
                  }));
                }
              }}
            />
          )}
        </div>
      )}

      {view === 'results' && activeAttempt && (
        <div className="flex-1 anim-page-enter">
          <Suspense fallback={<ViewSkeleton variant="results" />}>
            <ResultsView
            attempt={activeAttempt}
            targetBand={profile?.targetBand ?? 7.0}
            recommendedNext={recommendedNextTest}
            recommendedUnlocked={
              recommendedNextTest
                ? FREE_TEST_IDS.has(recommendedNextTest.id) || unlockedTestIds.has(recommendedNextTest.id)
                : true
            }
            priceCents={paymentConfig?.priceCents ?? 200}
            evaluation={evaluationsByAttempt[activeAttempt.id]}
            submittingReview={submittingReview}
            reviewError={reviewError}
            onWithdrawReview={(evalId) => void handleWithdrawEvaluation(evalId)}
            onStartNextTest={(nextId, nextScope) => {
              pendingPlanMockDayRef.current = null;
              pendingPlanReadingMockDayRef.current = null;
              startExam(nextId, nextScope, false);
            }}
            onUnlockNextTest={(nextId, nextScope) => handleRequestUnlock(nextId, nextScope)}
            canEmailReport={Boolean(user && emailConfig.configured)}
            emailReportStatus={emailReportStatus}
            emailReportMessage={emailReportMessage}
            onEmailReport={() => void handleSendScoreEmail(activeAttempt)}
            referralNotice={referralNotice}
            onOpenReferral={handleOpenReferral}
            onBackHome={() => setView('home')}
            onRetake={(s) => {
              pendingPlanMockDayRef.current = null;
              pendingPlanReadingMockDayRef.current = null;
              startExam(activeAttempt.testId, s, true);
            }}
            onEvaluateWithAi={() => void handleEvaluateWithAi(activeAttempt)}
            aiEvaluating={aiEvaluating}
            onStartExaminerCheckout={() => void handleStartWritingExaminerCheckout(activeAttempt)}
            onSaveWord={handleAddVocabularyWord}
            />
          </Suspense>
        </div>
      )}

      {view === 'examiner' && user && isStaff && (
        <div className="flex-1 flex flex-col anim-page-enter">
          <Suspense fallback={<ViewSkeleton variant="examiner" />}>
            <ExaminerDeskView
              userUid={user.uid}
              userName={profile?.displayName || user.displayName || 'Examiner'}
              role={userRole}
              firebaseUser={user}
              onBackHome={() => setView('home')}
            />
          </Suspense>
        </div>
      )}

      {view === 'vocabulary' && user && (
        <div className="flex-1 flex flex-col anim-page-enter">
          <Suspense fallback={<ViewSkeleton variant="vocabulary" />}>
            <VocabularyView
              items={vocabItems}
              attempts={attempts}
              loading={vocabLoading}
              error={vocabError}
              onAddWord={handleAddVocabularyWord}
              onUpdateWord={handleUpdateVocabularyWord}
              onReviewWord={handleReviewVocabularyWord}
              onDeleteWord={handleDeleteVocabularyWord}
              onBackHome={() => setView('home')}
            />
          </Suspense>
        </div>
      )}

      {view === 'plan' && (
        <div className="flex-1 flex flex-col anim-page-enter">
          <Suspense fallback={<ViewSkeleton variant="plan" />}>
            <StudyPlanView
              isSignedIn={Boolean(user)}
              user={user}
              fontScale={fontScale}
              unlockedTestIds={unlockedTestIds}
              priceCents={paymentConfig?.priceCents ?? 200}
              progress={listeningPlan}
              loading={planLoading}
              error={planError}
              readingProgress={readingPlan}
              readingError={readingPlanError}
              attempts={attempts}
              drillHistory={drillHistory}
              onUpdateProgress={handleUpdateListeningPlan}
              onResetProgress={handleResetListeningPlan}
              onUpdateReadingProgress={handleUpdateReadingPlan}
              onResetReadingProgress={handleResetReadingPlan}
              onStartListeningTest={(testId, planDayNumber) => {
                pendingPlanReadingMockDayRef.current = null;
                pendingPlanMockDayRef.current = planDayNumber ?? null;
                startExam(testId, 'listening', false);
              }}
              onStartReadingTest={(testId, planDayNumber) => {
                pendingPlanMockDayRef.current = null;
                pendingPlanReadingMockDayRef.current = planDayNumber ?? null;
                startExam(testId, 'reading', false);
              }}
              onSaveDrill={handleSaveDrill}
              onSaveWord={user ? handleAddVocabularyWord : undefined}
              onSignInRequest={() => setSignInModalOpen(true)}
              onUnlockTest={handleRequestUnlock}
              onOpenVocabulary={() => setView('vocabulary')}
            />
          </Suspense>
        </div>
      )}

      {/* Confirm Submit Modal */}
      {confirmSubmitOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-0 sm:p-4 anim-backdrop-in"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm submission"
        >
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-700 rounded-t-3xl sm:rounded-xl p-5 sm:p-6 pb-6 safe-pb shadow-xl space-y-4 anim-sheet-up sm:anim-modal-in">
            <div className="sm:hidden w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto -mt-1" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {activeModule === 'listening' && scope === 'full'
                ? 'Move to Reading module?'
                : activeModule === 'reading' && scope === 'full' && activeTestInfo.hasWriting
                ? 'Move to Writing module?'
                : `Submit ${activeModule} test?`}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {activeModule === 'writing' ? (
                <>
                  Your Task 1 and Task 2 drafts will be saved to your report with{' '}
                  <strong className="font-mono text-slate-900 dark:text-slate-100">
                    {formatTime(timeLeft)}
                  </strong>{' '}
                  remaining.
                </>
              ) : (
                <>
                  You have answered{' '}
                  <strong className="font-mono text-slate-900 dark:text-slate-100">
                    {answeredCount} of 40
                  </strong>{' '}
                  questions with{' '}
                  <strong className="font-mono text-slate-900 dark:text-slate-100">
                    {formatTime(timeLeft)}
                  </strong>{' '}
                  remaining.
                  {40 - answeredCount > 0 && ` ${40 - answeredCount} question(s) are still blank.`}
                </>
              )}
            </p>
            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 sm:gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 text-xs font-medium rounded-lg sm:rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Keep Reviewing
              </button>
              <button
                type="button"
                onClick={finishModuleOrExam}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 text-xs font-semibold rounded-lg sm:rounded-md bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors"
              >
                {activeModule === 'listening' && scope === 'full'
                  ? 'Continue to Reading'
                  : activeModule === 'reading' && scope === 'full' && activeTestInfo.hasWriting
                  ? 'Continue to Writing'
                  : 'Submit & Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm End Exam Modal */}
      {confirmEndOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-0 sm:p-4 anim-backdrop-in"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm ending exam"
        >
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-700 rounded-t-3xl sm:rounded-xl p-5 sm:p-6 pb-6 safe-pb shadow-xl space-y-4 anim-sheet-up sm:anim-modal-in">
            <div className="sm:hidden w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto -mt-1" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              End this exam session?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              You will return to the dashboard without grading. Your current answers remain saved as a draft so you can resume later, or you can submit now to score your attempt.
            </p>
            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmEndOpen(false)}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 text-xs font-medium rounded-lg sm:rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Keep Going
              </button>
              <button
                type="button"
                onClick={() => {
                  void flushDraftSave(activeTestId);
                  pendingPlanMockDayRef.current = null;
                  pendingPlanReadingMockDayRef.current = null;
                  setConfirmEndOpen(false);
                  setPendingListeningResult(null);
                  setPendingReadingResult(null);
                  setTimerPaused(false);
                  setView('home');
                }}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 text-xs font-semibold rounded-lg sm:rounded-md bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-500 dark:hover:bg-rose-400 transition-colors"
              >
                End Exam
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Retake Free Test Nudge Modal */}
      {retakePrompt && recommendedNextTest && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-0 sm:p-4 anim-backdrop-in"
          role="dialog"
          aria-modal="true"
          aria-label="Try an unseen exam"
        >
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-700 rounded-t-3xl sm:rounded-xl p-5 sm:p-6 pb-6 safe-pb shadow-xl space-y-4 anim-sheet-up sm:anim-modal-in">
            <div className="sm:hidden w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto -mt-1" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#1e3a5f] dark:text-sky-400">
                Unseen exam recommended
              </p>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Already practiced {getTestInfo(retakePrompt.testId).shortTitle}?
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Retaking familiar questions can make scores look higher than exam day. Try{' '}
              <strong className="text-slate-900 dark:text-slate-100">
                {recommendedNextTest.title}
              </strong>{' '}
              to measure your true band on fresh Listening, Reading, and Writing prompts.
            </p>
            <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  const target = retakePrompt;
                  setRetakePrompt(null);
                  launchExamSession(target.testId, target.scope, target.fresh);
                }}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 text-xs font-medium rounded-lg sm:rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                Continue Retaking {getTestInfo(retakePrompt.testId).shortTitle}
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetScope = retakePrompt.scope;
                  const nextId = recommendedNextTest.id;
                  setRetakePrompt(null);
                  handleRequestUnlock(nextId, targetScope);
                }}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 text-xs font-semibold rounded-lg sm:rounded-md bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors whitespace-nowrap"
              >
                Unlock {recommendedNextTest.shortTitle} · {formatPrice(paymentConfig?.priceCents ?? 200)} CAD
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sign-In Modal for guest attempts / unlocks */}
      {!user && signInModalOpen && (
        <Suspense fallback={<ModalSkeleton />}>
          <SignInModal
            open={signInModalOpen}
            loading={authLoading}
            error={syncError}
            pendingTestId={pendingAuthAction?.testId ?? null}
            pendingScope={pendingAuthAction?.scope ?? null}
            hasPendingReferral={hasPendingReferral}
            onClose={() => {
              setSignInModalOpen(false);
              setPendingAuthAction(null);
            }}
            onSignIn={() => void handleSignIn()}
          />
        </Suspense>
      )}

      {/* $2 Test Unlock Checkout Modal */}
      {checkoutTarget && user && (
        <Suspense fallback={<ModalSkeleton />}>
          <UnlockTestModal
            open={Boolean(checkoutTarget)}
            user={user}
            testId={checkoutTarget.testId}
            targetScope={checkoutTarget.scope}
            paymentConfig={paymentConfig}
            referralSummary={referralSummary}
            onRedeemReferral={(unlockedId) =>
              handleRedeemReferral(unlockedId, {
                scope: checkoutTarget.scope,
                fresh: checkoutTarget.fresh,
              })
            }
            onOpenReferral={() => {
              setCheckoutTarget(null);
              handleOpenReferral();
            }}
            onClose={() => setCheckoutTarget(null)}
            onUnlocked={(unlockedId) => {
              const target = checkoutTarget;
              setUnlockedTestIds((prev) => {
                const next = new Set(prev);
                next.add(unlockedId);
                return next;
              });
              setCheckoutTarget(null);
              launchExamSession(unlockedId, target.scope, target.fresh);
            }}
          />
        </Suspense>
      )}

      {/* Official Examiner Review Payment Modal ($1.00 CAD) */}
      {user && writingCheckoutAttempt && (
        <Suspense fallback={<ModalSkeleton />}>
          <WritingReviewCheckoutModal
            open={Boolean(writingCheckoutAttempt)}
            user={user}
            attempt={writingCheckoutAttempt}
            paymentConfig={paymentConfig}
            onClose={() => setWritingCheckoutAttempt(null)}
            onPaid={handleWritingReviewPaid}
          />
        </Suspense>
      )}

      {/* Refer a Friend Modal */}
      {user && referralModalOpen && (
        <Suspense fallback={<ModalSkeleton />}>
          <ReferralModal
            open={referralModalOpen}
            loading={referralLoading}
            summary={referralSummary}
            unlockedTestIds={unlockedTestIds}
            redeemingTestId={redeemingTestId}
            error={referralError}
            onClose={() => setReferralModalOpen(false)}
            onRedeemForTest={(testId) => handleRedeemReferral(testId)}
          />
        </Suspense>
      )}
      {/* Mobile Account Sheet (opened from floating bottom dock avatar) */}
      {user && view !== 'exam' && accountMenuOpen && (
        <div
          ref={mobileAccountMenuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Account settings"
          className="md:hidden fixed inset-x-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] max-w-sm mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-4 space-y-4 z-50 max-h-[75dvh] overflow-y-auto anim-sheet-up"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Account avatar'}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#1e3a5f] text-white dark:bg-sky-500 dark:text-slate-950 font-semibold text-sm flex items-center justify-center shrink-0">
                  {(profile?.displayName || user.displayName || user.email || 'U').slice(0, 1).toUpperCase()}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {profile?.displayName || user.displayName || 'IELTS Student'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate flex items-center gap-1.5">
                  <Cloud className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="truncate">{user.email || 'Cloud sync enabled'}</span>
                </p>
                {isStaff && (
                  <p className="text-[11px] font-semibold text-[#1e3a5f] dark:text-sky-400 mt-0.5 capitalize">
                    {userRole === 'admin' ? 'Admin · Examiner access' : 'Verified Examiner'}
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAccountMenuOpen(false)}
              aria-label="Close account menu"
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setAccountMenuOpen(false);
              handleOpenReferral();
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-semibold rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300"
          >
            <span className="inline-flex items-center gap-2">
              <Gift className="w-3.5 h-3.5" />
              Refer a Friend · Free Tests
            </span>
            {referralSummary && referralSummary.usableCredits > 0 && (
              <span className="font-mono text-[11px]">
                {referralSummary.usableCredits} ready
              </span>
            )}
          </button>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="space-y-1">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Target Band {savingPrefs ? '(Saving...)' : ''}
              </span>
              <select
                value={profile?.targetBand ?? 7.0}
                onChange={(e) =>
                  void handleUpdatePreferences({
                    targetBand: Number(e.target.value),
                    examDate: profile?.examDate ?? '',
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs font-mono font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              >
                {BAND_TARGETS.map((b) => (
                  <option key={b} value={b}>
                    Band {b.toFixed(1)}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Exam Date
              </span>
              <input
                type="date"
                value={profile?.examDate || ''}
                onChange={(e) =>
                  void handleUpdatePreferences({
                    targetBand: profile?.targetBand ?? 7.0,
                    examDate: e.target.value,
                  })
                }
                className="w-full px-2 py-1.5 text-xs font-mono rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
            </label>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={Boolean(profile?.emailRemindersOptIn)}
                disabled={savingPrefs}
                onChange={(e) =>
                  void handleUpdatePreferences({
                    targetBand: profile?.targetBand ?? 7.0,
                    examDate: profile?.examDate ?? '',
                    emailRemindersOptIn: e.target.checked,
                  })
                }
                className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 dark:border-slate-600 text-[#1e3a5f] focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30"
              />
              <span className="space-y-0.5">
                <span className="block text-xs font-medium text-slate-800 dark:text-slate-200 leading-snug">
                  Email me study reminders &amp; score reports
                </span>
                <span className="block text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                  Receive score summaries and occasional study nudges.
                </span>
              </span>
            </label>
            {emailPrefNotice && (
              <p
                className={`text-[11px] pl-6 ${
                  emailPrefNotice.kind === 'error'
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {emailPrefNotice.text}
              </p>
            )}
          </div>

          {syncError && (
            <p className="text-xs text-rose-700 dark:text-rose-400">
              {syncError}
            </p>
          )}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Floating Bottom Dock */}
      {user && view !== 'exam' && (
        <nav
          aria-label="Primary mobile navigation"
          className={`md:hidden fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] inset-x-4 max-w-[390px] mx-auto z-40 rounded-full bg-[#16191d]/95 backdrop-blur-md border border-white/10 shadow-[0_14px_34px_rgba(0,0,0,0.38)] p-1.5 transition-all duration-300 ease-out will-change-transform ${
            bottomBarHidden && !accountMenuOpen
              ? 'translate-y-[calc(100%+2.5rem)] opacity-0 pointer-events-none'
              : 'translate-y-0 opacity-100'
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <button
              type="button"
              aria-label="Home"
              onClick={() => {
                setAccountMenuOpen(false);
                navigateTo('home');
              }}
              className={`flex-1 h-11 rounded-full flex items-center justify-center transition-colors ${
                (view === 'home' || view === 'results') && !accountMenuOpen && !referralModalOpen
                  ? 'bg-[#2b3036] text-white'
                  : 'text-white/85 hover:text-white active:bg-white/10'
              }`}
            >
              <Home
                className="w-[22px] h-[22px]"
                fill={
                  (view === 'home' || view === 'results') && !accountMenuOpen && !referralModalOpen
                    ? 'currentColor'
                    : 'none'
                }
                strokeWidth={
                  (view === 'home' || view === 'results') && !accountMenuOpen && !referralModalOpen
                    ? 1.75
                    : 2
                }
              />
            </button>

            <button
              type="button"
              aria-label="Study Plan"
              onClick={() => {
                setAccountMenuOpen(false);
                navigateTo('plan');
              }}
              className={`flex-1 h-11 rounded-full flex items-center justify-center transition-colors ${
                view === 'plan' && !accountMenuOpen && !referralModalOpen
                  ? 'bg-[#2b3036] text-white'
                  : 'text-white/85 hover:text-white active:bg-white/10'
              }`}
            >
              <CalendarDays
                className="w-[22px] h-[22px]"
                strokeWidth={view === 'plan' && !accountMenuOpen ? 2.4 : 2}
              />
            </button>

            <button
              type="button"
              aria-label="Vocabulary"
              onClick={() => {
                setAccountMenuOpen(false);
                navigateTo('vocabulary');
              }}
              className={`flex-1 h-11 rounded-full flex items-center justify-center transition-colors ${
                view === 'vocabulary' && !accountMenuOpen && !referralModalOpen
                  ? 'bg-[#2b3036] text-white'
                  : 'text-white/85 hover:text-white active:bg-white/10'
              }`}
            >
              <BookOpen
                className="w-[22px] h-[22px]"
                strokeWidth={view === 'vocabulary' && !accountMenuOpen ? 2.4 : 2}
              />
            </button>

            {isStaff ? (
              <button
                type="button"
                aria-label="Examiner Desk"
                onClick={() => {
                  setAccountMenuOpen(false);
                  navigateTo('examiner');
                }}
                className={`flex-1 h-11 rounded-full flex items-center justify-center transition-colors ${
                  view === 'examiner' && !accountMenuOpen && !referralModalOpen
                    ? 'bg-[#2b3036] text-white'
                    : 'text-white/85 hover:text-white active:bg-white/10'
                }`}
              >
                <ClipboardCheck
                  className="w-[22px] h-[22px]"
                  strokeWidth={view === 'examiner' && !accountMenuOpen ? 2.4 : 2}
                />
              </button>
            ) : (
              <button
                type="button"
                aria-label="Refer a Friend"
                onClick={() => {
                  setAccountMenuOpen(false);
                  handleOpenReferral();
                }}
                className={`relative flex-1 h-11 rounded-full flex items-center justify-center transition-colors ${
                  referralModalOpen
                    ? 'bg-[#2b3036] text-white'
                    : 'text-white/85 hover:text-white active:bg-white/10'
                }`}
              >
                <Gift className="w-[22px] h-[22px]" strokeWidth={referralModalOpen ? 2.4 : 2} />
                {referralSummary && referralSummary.usableCredits > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 right-[calc(50%-14px)] w-2 h-2 rounded-full bg-[#ff2d55] ring-2 ring-[#16191d]"
                  />
                )}
              </button>
            )}

            <button
              ref={bottomAvatarBtnRef}
              type="button"
              aria-label="Account menu"
              onClick={() => {
                setBottomBarHidden(false);
                setAccountMenuOpen((open) => !open);
              }}
              className={`flex-1 h-11 rounded-full flex items-center justify-center transition-colors ${
                accountMenuOpen
                  ? 'bg-[#2b3036]'
                  : 'hover:bg-white/5 active:bg-white/10'
              }`}
            >
              <span className="relative inline-flex items-center justify-center">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Account avatar'}
                    referrerPolicy="no-referrer"
                    className={`w-8 h-8 rounded-full object-cover ${
                      accountMenuOpen ? 'ring-2 ring-white' : 'ring-1 ring-white/25'
                    }`}
                  />
                ) : (
                  <span
                    className={`w-8 h-8 rounded-full bg-white/20 text-white font-semibold text-xs flex items-center justify-center ${
                      accountMenuOpen ? 'ring-2 ring-white' : 'ring-1 ring-white/25'
                    }`}
                  >
                    {(profile?.displayName || user.displayName || user.email || 'U')
                      .slice(0, 1)
                      .toUpperCase()}
                  </span>
                )}
              </span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <SimulatorApp />
    </AppErrorBoundary>
  );
}
