import { QuestionTypeCategory, TestId } from '../types/exam';

export type PlanTaskAction =
  | { kind: 'start_listening_mock'; label: string; testId?: TestId }
  | { kind: 'open_drills'; label: string; questionType?: QuestionTypeCategory }
  | { kind: 'open_vocabulary'; label: string };

export interface PlanTask {
  id: string;
  label: string;
  detail?: string;
}

export interface AssignedMockItem {
  testId: TestId;
  label: string;
  badge?: string;
}

export interface ListeningPlanDay {
  day: number;
  phase: 'Assessment' | 'Section Mastery' | 'Targeted Review' | 'Exam Simulation';
  title: string;
  focusLabel: string;
  goal: string;
  estimatedMinutes: string;
  keyTips: string[];
  tasks: PlanTask[];
  /** Listening part (1–4) featured on this day for targeted Plan drill links */
  targetPart?: 1 | 2 | 3 | 4;
  /** Number of full mock tests scheduled on this day */
  mockCount: number;
  /** Number of individual section drills recommended on this day */
  sectionCount?: number;
  /** Exact full listening mock tests assigned to this day */
  assignedMocks?: AssignedMockItem[];
  /** Exact tests assigned for section-specific practice on this day */
  assignedSectionTests?: TestId[];
  primaryAction: PlanTaskAction;
  secondaryAction?: PlanTaskAction;
  notesPlaceholder: string;
}

export interface PlanBookGroup {
  book: string;
  shortLabel: string;
  roleSummary: string;
  tag: 'Core' | 'Bonus';
  tests: Array<{
    testId: TestId;
    dayTags: string[];
  }>;
}

export const LISTENING_PLAN_BOOKS: PlanBookGroup[] = [
  {
    book: 'Cambridge IELTS 14',
    shortLabel: 'Cambridge IELTS 14 GT',
    roleSummary: 'Core section-by-section mastery (Days 2–5) + final timed re-tests (Day 10)',
    tag: 'Core',
    tests: [
      { testId: 'c14t1', dayTags: ['Days 2–5 · S1–S4'] },
      { testId: 'c14t2', dayTags: ['Days 2–5 · S1–S4'] },
      { testId: 'c14t3', dayTags: ['Days 2–5 · S1–S4', 'Day 10 · Mock #1'] },
      { testId: 'c14t4', dayTags: ['Days 2–5 · S1–S4', 'Day 10 · Mock #2'] },
    ],
  },
  {
    book: 'Cambridge IELTS 16',
    shortLabel: 'Cambridge IELTS 16 GT',
    roleSummary: 'Unseen mid-plan check (Day 6), targeted mock (Day 7) & timed double mocks (Day 8)',
    tag: 'Core',
    tests: [
      { testId: 'c16t1', dayTags: ['Day 6 · Mid-Plan Mock'] },
      { testId: 'c16t2', dayTags: ['Day 7 · Full Mock'] },
      { testId: 'c16t3', dayTags: ['Day 8 · Mock #1'] },
      { testId: 'c16t4', dayTags: ['Day 8 · Mock #2'] },
    ],
  },
  {
    book: 'Cambridge IELTS 15',
    shortLabel: 'Cambridge IELTS 15 GT',
    roleSummary: 'Free baseline test (Day 1), 5th section-mastery set (Days 2–5) & double mocks (Day 9)',
    tag: 'Bonus',
    tests: [
      { testId: 'test1', dayTags: ['Day 1 · Baseline', 'Day 7 · Extra #1'] },
      { testId: 'test2', dayTags: ['Days 2–5 · 5th Test', 'Day 7 · Extra #2'] },
      { testId: 'test3', dayTags: ['Day 9 · Mock #1'] },
      { testId: 'test4', dayTags: ['Day 9 · Mock #2'] },
    ],
  },
];

export const LISTENING_10_DAY_PLAN: ListeningPlanDay[] = [
  {
    day: 1,
    phase: 'Assessment',
    title: 'Baseline Mock & Mistake Audit',
    focusLabel: 'Full Test Diagnostic',
    goal: 'Take one full timed listening test (free Cambridge 15 Test 1) to find your starting band score and highlight every weak area.',
    estimatedMinutes: '50 min',
    mockCount: 1,
    assignedMocks: [{ testId: 'test1', label: 'Baseline Mock', badge: 'FREE' }],
    keyTips: [
      'Sit the test under real timing so your baseline score is honest.',
      'Highlight every question you missed and note which part (1–4) dropped the most marks.',
      'Record your starting score below so you can compare it on Day 6 and Day 10.',
    ],
    tasks: [
      {
        id: 'd1_mock',
        label: 'Complete 1 full Listening mock test (IELTS 15 Test 1 — Free)',
        detail: 'Use timed exam mode to get an honest baseline score.',
      },
      {
        id: 'd1_score',
        label: 'Record your Day 1 baseline score (out of 40)',
      },
      {
        id: 'd1_mistakes',
        label: 'Highlight every wrong answer and list weak sections / question types',
      },
      {
        id: 'd1_vocab',
        label: 'Save new unfamiliar words to your Vocabulary list',
      },
    ],
    primaryAction: { kind: 'start_listening_mock', label: 'Start I15 T1 Baseline', testId: 'test1' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Open Vocabulary' },
    notesPlaceholder: 'Which section had the most mistakes? Note spelling errors, missed cues, or question types...',
  },
  {
    day: 2,
    phase: 'Section Mastery',
    title: 'Master Section 1 (5 Tests)',
    focusLabel: 'Names, Numbers & Spelling',
    goal: 'Complete Section 1 from Cambridge 14 (Tests 1–4) plus Cambridge 15 Test 2 so everyday blanks become nearly automatic.',
    estimatedMinutes: '45–60 min',
    sectionCount: 5,
    mockCount: 0,
    targetPart: 1,
    assignedSectionTests: ['c14t1', 'c14t2', 'c14t3', 'c14t4', 'test2'],
    keyTips: [
      'Section 1 is almost all fill-in-the-blank — a single wrong letter makes the whole answer wrong.',
      'Drill names, phone numbers, postcodes, prices, and dates until you copy them cleanly on the first listen.',
      'Double-check singular vs. plural (-s / -es) endings right after listening.',
    ],
    tasks: [
      { id: 'd2_s1_1', label: 'Cambridge 14 Test 1 — Section 1 & spelling check' },
      { id: 'd2_s1_2', label: 'Cambridge 14 Test 2 — Section 1 & spelling check' },
      { id: 'd2_s1_3', label: 'Cambridge 14 Test 3 — Section 1 & spelling check' },
      { id: 'd2_s1_4', label: 'Cambridge 14 Test 4 — Section 1 & spelling check' },
      { id: 'd2_s1_5', label: 'Cambridge 15 Test 2 — Section 1 & spelling check' },
      {
        id: 'd2_audit',
        label: 'Review every spelling, number, date, and singular/plural mistake',
      },
    ],
    primaryAction: { kind: 'open_drills', label: 'Practice Note Completion', questionType: 'Note Completion' },
    secondaryAction: { kind: 'open_drills', label: 'Table Completion Drills', questionType: 'Table Completion' },
    notesPlaceholder: 'List tricky spellings, number formats, or plural endings you missed across the 5 tests...',
  },
  {
    day: 3,
    phase: 'Section Mastery',
    title: 'Master Section 2 (5 Tests)',
    focusLabel: 'Maps, Directions & Short MCQs',
    goal: 'Complete Section 2 from Cambridge 14 (Tests 1–4) plus Cambridge 15 Test 2 to master maps, labelling, and concise MCQs.',
    estimatedMinutes: '50–65 min',
    sectionCount: 5,
    mockCount: 0,
    targetPart: 2,
    assignedSectionTests: ['c14t1', 'c14t2', 'c14t3', 'c14t4', 'test2'],
    keyTips: [
      'Track the speaker step by step on maps using starting points, turns, and compass directions.',
      'Section 2 MCQs typically have shorter options than Section 3 — scan keywords before audio starts.',
      'If you lose the place on a map, jump to the next landmark the speaker names instead of freezing.',
    ],
    tasks: [
      { id: 'd3_s2_1', label: 'Cambridge 14 Test 1 — Section 2' },
      { id: 'd3_s2_2', label: 'Cambridge 14 Test 2 — Section 2' },
      { id: 'd3_s2_3', label: 'Cambridge 14 Test 3 — Section 2' },
      { id: 'd3_s2_4', label: 'Cambridge 14 Test 4 — Section 2' },
      { id: 'd3_s2_5', label: 'Cambridge 15 Test 2 — Section 2' },
      {
        id: 'd3_audit',
        label: 'Review map direction phrases and MCQ traps from all 5 tests',
      },
    ],
    primaryAction: { kind: 'open_drills', label: 'Practice Map Labelling', questionType: 'Map Labelling' },
    secondaryAction: { kind: 'open_drills', label: 'Listening MCQ Drills', questionType: 'Multiple Choice' },
    notesPlaceholder: 'Note direction phrases that tripped you up (e.g., opposite, just past, adjacent)...',
  },
  {
    day: 4,
    phase: 'Section Mastery',
    title: 'Master Section 3 (5 Tests)',
    focusLabel: 'Conversations, Tone & Distractors',
    goal: 'Complete Section 3 from Cambridge 14 (Tests 1–4) plus Cambridge 15 Test 2 to decode multi-speaker debates and traps.',
    estimatedMinutes: '55–70 min',
    sectionCount: 5,
    mockCount: 0,
    targetPart: 3,
    assignedSectionTests: ['c14t1', 'c14t2', 'c14t3', 'c14t4', 'test2'],
    keyTips: [
      'Listen for speaker tone (positive vs. negative, hesitant vs. agreed) — not just repeated keywords.',
      'Expect distractors: speakers often propose an option first and then reject or replace it.',
      'For matching/list questions, focus on what the two speakers finally decide together.',
    ],
    tasks: [
      { id: 'd4_s3_1', label: 'Cambridge 14 Test 1 — Section 3' },
      { id: 'd4_s3_2', label: 'Cambridge 14 Test 2 — Section 3' },
      { id: 'd4_s3_3', label: 'Cambridge 14 Test 3 — Section 3' },
      { id: 'd4_s3_4', label: 'Cambridge 14 Test 4 — Section 3' },
      { id: 'd4_s3_5', label: 'Cambridge 15 Test 2 — Section 3' },
      {
        id: 'd4_audit',
        label: 'Analyze every distractor where speakers changed their mind',
      },
    ],
    primaryAction: { kind: 'open_drills', label: 'Practice Matching Drills', questionType: 'Matching' },
    secondaryAction: { kind: 'open_drills', label: 'Choose Two Drills', questionType: 'Choose Two' },
    notesPlaceholder: 'Write down distractor signals you caught (e.g., "I thought about X, actually...")...',
  },
  {
    day: 5,
    phase: 'Section Mastery',
    title: 'Master Section 4 (5 Tests)',
    focusLabel: 'Fast Academic Lectures & Paraphrasing',
    goal: 'Complete Section 4 from Cambridge 14 (Tests 1–4) plus Cambridge 15 Test 2. Target 18–19/20 across Sections 1 and 4.',
    estimatedMinutes: '55–70 min',
    sectionCount: 5,
    mockCount: 0,
    targetPart: 4,
    assignedSectionTests: ['c14t1', 'c14t2', 'c14t3', 'c14t4', 'test2'],
    keyTips: [
      'Section 4 is a continuous academic lecture with faster pacing — use headings and bullet flow to stay anchored.',
      'Answers are heavily paraphrased: listen for meaning and synonyms, never identical phrasing.',
      'Strong Section 1 + Section 4 accuracy (18–19/20) gives you a huge cushion toward Band 8.',
    ],
    tasks: [
      { id: 'd5_s4_1', label: 'Cambridge 14 Test 1 — Section 4' },
      { id: 'd5_s4_2', label: 'Cambridge 14 Test 2 — Section 4' },
      { id: 'd5_s4_3', label: 'Cambridge 14 Test 3 — Section 4' },
      { id: 'd5_s4_4', label: 'Cambridge 14 Test 4 — Section 4' },
      { id: 'd5_s4_5', label: 'Cambridge 15 Test 2 — Section 4' },
      {
        id: 'd5_audit',
        label: 'Write down paraphrased pairs (question word → audio phrase)',
      },
    ],
    primaryAction: { kind: 'open_drills', label: 'Practice Note Completion', questionType: 'Note Completion' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Save Paraphrases to Vocab' },
    notesPlaceholder: 'Record useful paraphrases (question text → what the lecturer actually said)...',
  },
  {
    day: 6,
    phase: 'Targeted Review',
    title: 'Mid-Plan Mock & Weak-Area Check',
    focusLabel: 'Re-Assess & Pinpoint Weak Part',
    goal: 'Take unseen Cambridge 16 Test 1, compare against Day 1, read the audio script, and pick your weakest section for Day 7.',
    estimatedMinutes: '60 min',
    mockCount: 1,
    assignedMocks: [{ testId: 'c16t1', label: 'Mid-Plan Mock', badge: 'UNSEEN' }],
    keyTips: [
      'Compare today’s score directly against Day 1 to confirm which sections improved.',
      'Read the audio script line by line for any question you missed so you catch exact missed cues.',
      'Select your weakest section below — Day 7 will automatically tailor its 2 extra practice sections to it.',
    ],
    tasks: [
      { id: 'd6_mock', label: 'Complete Cambridge 16 Test 1 (Full Timed Listening)' },
      { id: 'd6_score', label: 'Record your Day 6 mid-plan score (out of 40)' },
      { id: 'd6_weak', label: 'Select your weakest section below for Day 7 extra practice' },
      { id: 'd6_script', label: 'Read the audio script and analyze every mistake' },
    ],
    primaryAction: { kind: 'start_listening_mock', label: 'Start I16 T1 Mock', testId: 'c16t1' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Review Vocabulary' },
    notesPlaceholder: 'Compare Day 6 vs Day 1. What mistakes still show up most often?',
  },
  {
    day: 7,
    phase: 'Targeted Review',
    title: 'Full Mock + 2 Extra Weak Sections',
    focusLabel: 'Targeted Recovery & Scripts',
    goal: 'Run unseen Cambridge 16 Test 2, then add 2 extra drills of your weakest section from Cambridge 15 Tests 1 & 2.',
    estimatedMinutes: '75–90 min',
    mockCount: 1,
    sectionCount: 2,
    assignedMocks: [{ testId: 'c16t2', label: 'Full Mock Test', badge: 'UNSEEN' }],
    assignedSectionTests: ['test1', 'test2'],
    keyTips: [
      'Stack extra reps on the exact section holding your band back (e.g. two extra Part 3 sets).',
      'Reading audio scripts turns passive mistakes into recognizable patterns.',
      'Keep adding high-frequency synonyms and academic words to your Vocabulary list.',
    ],
    tasks: [
      { id: 'd7_mock', label: 'Complete Cambridge 16 Test 2 (Full Timed Listening)' },
      { id: 'd7_extra_1', label: 'Extra weak-section drill #1 (IELTS 15 Test 1)' },
      { id: 'd7_extra_2', label: 'Extra weak-section drill #2 (IELTS 15 Test 2)' },
      { id: 'd7_script', label: 'Read audio scripts & analyze every error made today' },
      { id: 'd7_vocab', label: 'Add new paraphrasing vocabulary words' },
    ],
    primaryAction: { kind: 'start_listening_mock', label: 'Start I16 T2 Mock', testId: 'c16t2' },
    secondaryAction: { kind: 'open_drills', label: 'Open Weak-Section Drills' },
    notesPlaceholder: 'What improved after doubling up on your weakest section? Note script discoveries...',
  },
  {
    day: 8,
    phase: 'Exam Simulation',
    title: 'Two Full Timed Mocks (Day 8)',
    focusLabel: 'Stamina & Error Analysis',
    goal: 'Complete Cambridge 16 Tests 3 & 4 under strict timed exam conditions and analyze errors after each one.',
    estimatedMinutes: '90–110 min',
    mockCount: 2,
    assignedMocks: [
      { testId: 'c16t3', label: 'Mock Test #1', badge: 'UNSEEN' },
      { testId: 'c16t4', label: 'Mock Test #2', badge: 'UNSEEN' },
    ],
    keyTips: [
      'Do not pause or replay audio — train real exam concentration across 40 questions twice.',
      'Spend real time reviewing why you missed each answer, not just counting the score.',
      'Keep fueling vocabulary between tests to sharpen paraphrase speed.',
    ],
    tasks: [
      { id: 'd8_mock_1', label: 'Complete Cambridge 16 Test 3 (Timed Mock #1)' },
      { id: 'd8_audit_1', label: 'Analyze errors & check audio script for I16 T3' },
      { id: 'd8_mock_2', label: 'Complete Cambridge 16 Test 4 (Timed Mock #2)' },
      { id: 'd8_audit_2', label: 'Analyze errors & check audio script for I16 T4' },
      { id: 'd8_vocab', label: 'Review and add vocabulary for paraphrasing' },
    ],
    primaryAction: { kind: 'start_listening_mock', label: 'Start I16 T3 Mock', testId: 'c16t3' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Open Vocabulary' },
    notesPlaceholder: 'Log both scores and the top 2 error patterns to watch tomorrow...',
  },
  {
    day: 9,
    phase: 'Exam Simulation',
    title: 'Two Full Timed Mocks (Day 9)',
    focusLabel: 'Precision & Trap Avoidance',
    goal: 'Complete Cambridge 15 Tests 3 & 4 under strict timed conditions focusing on zero silly spelling or word-limit mistakes.',
    estimatedMinutes: '90–110 min',
    mockCount: 2,
    assignedMocks: [
      { testId: 'test3', label: 'Mock Test #1', badge: 'UNSEEN' },
      { testId: 'test4', label: 'Mock Test #2', badge: 'UNSEEN' },
    ],
    keyTips: [
      'Before locking in answers, verify word-count limits (e.g., ONE WORD ONLY vs. TWO WORDS).',
      'Catch spelling slips and missing plural -s endings during final check time.',
      'Stay calm if you miss one question — move on instantly so one miss never becomes three.',
    ],
    tasks: [
      { id: 'd9_mock_1', label: 'Complete Cambridge 15 Test 3 (Timed Mock #1)' },
      { id: 'd9_audit_1', label: 'Analyze errors & check audio script for I15 T3' },
      { id: 'd9_mock_2', label: 'Complete Cambridge 15 Test 4 (Timed Mock #2)' },
      { id: 'd9_audit_2', label: 'Analyze errors & check audio script for I15 T4' },
      { id: 'd9_vocab', label: 'Review and add vocabulary for paraphrasing' },
    ],
    primaryAction: { kind: 'start_listening_mock', label: 'Start I15 T3 Mock', testId: 'test3' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Open Vocabulary' },
    notesPlaceholder: 'Track both scores — how many careless spelling/plural errors did you prevent?',
  },
  {
    day: 10,
    phase: 'Exam Simulation',
    title: 'Final Double Mock & Band Audit',
    focusLabel: 'Peak Exam Readiness',
    goal: 'Finish with Cambridge 14 Tests 3 & 4 as full timed mocks to simulate 13–14 full listening tests across 10 days.',
    estimatedMinutes: '90–110 min',
    mockCount: 2,
    assignedMocks: [
      { testId: 'c14t3', label: 'Final Mock #1', badge: 'RE-TEST' },
      { testId: 'c14t4', label: 'Final Mock #2', badge: 'RE-TEST' },
    ],
    keyTips: [
      'Re-running Cambridge 14 Tests 3 & 4 in full timed mode confirms your speed and accuracy under exam pressure.',
      'Do a calm review of your most frequent mistakes across Days 1–10 rather than cramming.',
      'Take one final pass over saved vocabulary and paraphrase notes.',
    ],
    tasks: [
      { id: 'd10_mock_1', label: 'Complete Cambridge 14 Test 3 (Final Timed Mock #1)' },
      { id: 'd10_audit_1', label: 'Analyze errors & read script for I14 T3' },
      { id: 'd10_mock_2', label: 'Complete Cambridge 14 Test 4 (Final Timed Mock #2)' },
      { id: 'd10_audit_2', label: 'Analyze errors & read script for I14 T4' },
      { id: 'd10_final', label: 'Review Day 1 → Day 10 mistakes & vocabulary summary' },
    ],
    primaryAction: { kind: 'start_listening_mock', label: 'Start I14 T3 Mock', testId: 'c14t3' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Final Vocab Review' },
    notesPlaceholder: 'Final reflection: compare your Day 1 baseline vs Day 10 mock scores!',
  },
];

export const TOTAL_PLAN_TASKS = LISTENING_10_DAY_PLAN.reduce(
  (sum, d) => sum + d.tasks.length,
  0
);
