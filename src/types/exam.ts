export type TestId =
  | 'test1'
  | 'test2'
  | 'test3'
  | 'test4'
  | 'c16t1'
  | 'c16t2'
  | 'c16t3'
  | 'c16t4'
  | 'c14t1'
  | 'c14t2'
  | 'c14t3'
  | 'c14t4'
  | 'c17t1'
  | 'c17t2'
  | 'c17t3'
  | 'c17t4';

export type ModuleType = 'listening' | 'reading' | 'writing';

export type ExamScope = 'full' | 'listening' | 'reading' | 'writing';

export type ExamMode = 'exam' | 'practice';

export type AppView = 'home' | 'exam' | 'results' | 'examiner' | 'vocabulary' | 'plan';

export type FontScale = 'sm' | 'md' | 'lg';

export type AnswerMap = Record<number, string>;

export type HighlightRange = {
  id: string;
  passageId: string;
  blockId: string;
  start: number;
  end: number;
  text: string;
};

export type QuestionTypeCategory =
  | 'Table Completion'
  | 'Note Completion'
  | 'Sentence Completion'
  | 'Multiple Choice'
  | 'Map Labelling'
  | 'Choose Two'
  | 'Matching'
  | 'True / False / Not Given'
  | 'Matching Information'
  | 'Matching Headings'
  | 'Summary Completion';

export interface QuestionMeta {
  number: number;
  module: 'listening' | 'reading';
  part: number; // Listening 1-4, Reading 1-3
  sectionLabel: string;
  type: QuestionTypeCategory;
  prompt: string;
  acceptedAnswers: string[]; // lowercase normalized acceptable answers
  displayAnswer: string;
  explanation: string;
  pairGroup?: number[]; // e.g., [21, 22] for "Choose TWO" questions graded in either order
}

export interface GradedQuestionResult {
  meta: QuestionMeta;
  userAnswer: string;
  isCorrect: boolean;
  isUnanswered: boolean;
  isFlagged: boolean;
}

export interface ModuleResult {
  module: 'listening' | 'reading';
  rawScore: number;
  totalQuestions: number;
  bandScore: number;
  timeSpentSeconds: number;
  results: GradedQuestionResult[];
}

export interface ExamAttempt {
  id: string;
  testId: TestId;
  dateIso: string;
  mode: ExamMode;
  scope: ExamScope;
  listening?: ModuleResult;
  reading?: ModuleResult;
  listeningAnswers?: AnswerMap;
  readingAnswers?: AnswerMap;
  writingTask1?: string;
  writingTask2?: string;
  readingHighlights?: HighlightRange[];
  overallBand: number;
  synced?: boolean;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email?: string;
  targetBand: number;
  examDate?: string;
  emailRemindersOptIn?: boolean;
}

export interface TestCatalogItem {
  id: TestId;
  book: 'Cambridge IELTS 14' | 'Cambridge IELTS 15' | 'Cambridge IELTS 16' | 'Cambridge IELTS 17';
  title: string;
  shortTitle: string;
  subtitle: string;
  hasWriting: boolean;
  listeningTopics: string;
  readingTopics: string;
}

export interface TestDraft {
  listeningAnswers: AnswerMap;
  readingAnswers: AnswerMap;
  listeningFlags: Record<number, boolean>;
  readingFlags: Record<number, boolean>;
  readingNotes: string;
  readingHighlights: HighlightRange[];
  writingTask1: string;
  writingTask2: string;
}

export type UserRole = 'candidate' | 'examiner' | 'admin';

export interface StaffRoleRecord {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'examiner';
  assignedBy: string;
  createdAtIso?: string;
  updatedAtIso?: string;
}

export interface RoleInviteRecord {
  email: string;
  role: 'examiner';
  label?: string;
  status: 'pending' | 'accepted';
  invitedBy: string;
  claimedByUid?: string;
  createdAtIso?: string;
  updatedAtIso?: string;
}

type EvaluationModule = 'writing' | 'speaking';
export type EvaluationStatus = 'submitted' | 'claimed' | 'scored';

export interface WritingTaskScore {
  taskResponse: number; // Task Achievement (T1) or Task Response (T2), 0-9
  coherence: number; // Coherence & Cohesion, 0-9
  lexical: number; // Lexical Resource, 0-9
  grammar: number; // Grammatical Range & Accuracy, 0-9
  band: number; // Average rounded to nearest 0.5
  feedback: string;
}

export interface EvaluationRecord {
  id: string;
  candidateId: string;
  candidateName: string;
  attemptId: string;
  testId: TestId;
  module: EvaluationModule;
  status: EvaluationStatus;
  writingTask1: string;
  writingTask2: string;
  task1Words: number;
  task2Words: number;
  assignedExaminerId?: string;
  assignedExaminerName?: string;
  task1Score?: WritingTaskScore;
  task2Score?: WritingTaskScore;
  overallBand?: number;
  overallComment?: string;
  claimedAtIso?: string;
  scoredAtIso?: string;
  createdAtIso?: string;
  updatedAtIso?: string;
}

export type VocabularyStatus = 'learning' | 'mastered';

export interface VocabularyItem {
  id: string;
  ownerId: string;
  word: string;
  meaning: string;
  context: string;
  testId?: TestId;
  passageTitle?: string;
  status: VocabularyStatus;
  reviewCount: number;
  lastReviewedAtIso?: string;
  createdAtIso?: string;
  updatedAtIso?: string;
}

export interface SaveVocabularyPayload {
  word: string;
  meaning?: string;
  context?: string;
  testId?: TestId;
  passageTitle?: string;
}

export type DrillMode = 'standard' | 'retry_missed';

export interface DrillRecord {
  id: string;
  ownerId: string;
  drillKey: string;
  testId: TestId;
  module: 'listening' | 'reading';
  part: number;
  questionType: QuestionTypeCategory;
  sectionLabel: string;
  rawScore: number;
  totalQuestions: number;
  accuracyPct: number;
  timeSpentSeconds: number;
  timed: boolean;
  mode: DrillMode;
  readingHighlights?: HighlightRange[];
  completedAtIso: string;
  createdAtIso?: string;
}

export interface SaveDrillPayload {
  drillKey: string;
  testId: TestId;
  module: 'listening' | 'reading';
  part: number;
  questionType: QuestionTypeCategory;
  sectionLabel: string;
  rawScore: number;
  totalQuestions: number;
  accuracyPct: number;
  timeSpentSeconds: number;
  timed: boolean;
  mode: DrillMode;
  readingHighlights?: HighlightRange[];
  completedAtIso: string;
}

export type ReferralRewardType = 'referrer' | 'friend';

export interface ReferralCredit {
  claimId: string;
  friendUid: string;
  rewardType: ReferralRewardType;
}

export interface ReferralUnlockRecord {
  slotId: 'slot_1' | 'slot_2' | 'slot_3';
  testId: TestId;
  rewardType: ReferralRewardType;
  friendUid: string;
  claimId: string;
  unlockedAtIso?: string;
}

export interface ReferralSummary {
  code: string | null;
  pendingFriendsCount: number;
  qualifiedFriendsCount: number;
  invitedStatus: 'none' | 'pending' | 'qualified';
  unlockedTests: ReferralUnlockRecord[];
  availableCredits: ReferralCredit[];
  maxUnlocks: number;
  remainingCap: number;
  usableCredits: number;
}


