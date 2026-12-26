import { QuestionTypeCategory, TestId } from '../types/exam';
import { AssignedMockItem, PlanBookGroup, PlanTask } from './listeningPlan';

export type ReadingPlanTaskAction =
  | { kind: 'start_reading_mock'; label: string; testId?: TestId }
  | { kind: 'open_reading_drills'; label: string; questionType?: QuestionTypeCategory }
  | { kind: 'open_vocabulary'; label: string };

export interface AssignedDrillRef {
  drillKey: string;
  label: string;
  questionCount: number;
}

export interface ReadingPlanDay {
  day: number;
  phase: 'Diagnostic' | 'Question-Type Mastery' | 'Exam Simulation' | 'Final Revision';
  title: string;
  focusLabel: string;
  goal: string;
  estimatedMinutes: string;
  keyTips: string[];
  synonymFocus: string;
  tasks: PlanTask[];
  mockCount: number;
  targetQuestionTypes?: QuestionTypeCategory[];
  assignedMocks?: AssignedMockItem[];
  assignedDrills?: AssignedDrillRef[];
  drillCoverageNote?: string;
  primaryAction: ReadingPlanTaskAction;
  secondaryAction?: ReadingPlanTaskAction;
  notesPlaceholder: string;
}

export const READING_PLAN_BOOKS: PlanBookGroup[] = [
  {
    book: 'Cambridge IELTS 15',
    shortLabel: 'Cambridge IELTS 15 GT',
    roleSummary: 'Free baseline diagnostic (Day 1), targeted drills (Days 2–6) & timed double mocks (Day 9)',
    tag: 'Core',
    tests: [
      { testId: 'test1', dayTags: ['Day 1 · Baseline', 'Days 2, 5 · Drills'] },
      { testId: 'test2', dayTags: ['Day 4 · Headings', 'Day 5 · Match Info'] },
      { testId: 'test3', dayTags: ['Days 2, 3, 6 · Drills', 'Day 9 · Mock #1'] },
      { testId: 'test4', dayTags: ['Days 2, 6 · Drills', 'Day 9 · Mock #2'] },
    ],
  },
  {
    book: 'Cambridge IELTS 16',
    shortLabel: 'Cambridge IELTS 16 GT',
    roleSummary: 'Question-type mastery sets (Days 2–6) + timed 60-min double mocks (Days 7–8)',
    tag: 'Core',
    tests: [
      { testId: 'c16t1', dayTags: ['Days 2–4 · Drills', 'Day 7 · Mock #1'] },
      { testId: 'c16t2', dayTags: ['Days 2, 6 · Drills', 'Day 7 · Mock #2'] },
      { testId: 'c16t3', dayTags: ['Days 2–4 · Drills', 'Day 8 · Mock #1'] },
      { testId: 'c16t4', dayTags: ['Day 2, 6 · Drills', 'Day 8 · Mock #2'] },
    ],
  },
  {
    book: 'Cambridge IELTS 14',
    shortLabel: 'Cambridge IELTS 14 GT',
    roleSummary: 'Extra blanks, TFNG, Headings, Match Info, MCQ drills (Days 2–6) & Day 10 review',
    tag: 'Bonus',
    tests: [
      { testId: 'c14t1', dayTags: ['Days 2, 4–6 · Drills'] },
      { testId: 'c14t2', dayTags: ['Day 5 · Match Info'] },
      { testId: 'c14t3', dayTags: ['Days 2, 6 · Drills', 'Day 10 · Review'] },
      { testId: 'c14t4', dayTags: ['Days 2, 3, 6 · Drills', 'Day 10 · Review'] },
    ],
  },
];

export const READING_10_DAY_PLAN: ReadingPlanDay[] = [
  {
    day: 1,
    phase: 'Diagnostic',
    title: 'Full Mock Test & Weakness Diagnosis',
    focusLabel: 'Complete 60-Min Diagnostic',
    goal: 'Take one full timed General Training Reading mock (free Cambridge 15 Test 1) to uncover confusing question types, pacing gaps, and weak areas.',
    estimatedMinutes: '75 min',
    mockCount: 1,
    assignedMocks: [{ testId: 'test1', label: 'Baseline Mock', badge: 'FREE' }],
    synonymFocus: 'Log 5–10 paraphrased word pairs from Section 3 (question word → passage phrase).',
    keyTips: [
      'Sit all 3 sections in 60 strict minutes — aim for ~15 min S1, ~20 min S2, ~25 min S3.',
      'Write down confusing question types and exact reasons for every mistake before moving on.',
      'Record your starting score below so you can measure progress across Days 7–9 and Day 10.',
    ],
    tasks: [
      {
        id: 'rd1_mock',
        label: 'Complete 1 full timed Reading mock (IELTS 15 Test 1 — Free)',
        detail: 'Use exam mode with the 60-minute timer.',
      },
      { id: 'rd1_score', label: 'Record your Day 1 baseline Reading score (out of 40)' },
      {
        id: 'rd1_audit',
        label: 'Write down confusing question types and every missed answer',
      },
      {
        id: 'rd1_syn',
        label: 'Daily Synonym Focus: save 5–10 question-to-passage paraphrase pairs',
      },
    ],
    primaryAction: { kind: 'start_reading_mock', label: 'Start I15 T1 Reading', testId: 'test1' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Open Vocabulary' },
    notesPlaceholder: 'Which question types confused you most? Note timing issues and paraphrase misses...',
  },
  {
    day: 2,
    phase: 'Question-Type Mastery',
    title: 'Blanks & Summary Blanks Mastery',
    focusLabel: '30+ Blanks & 30 Summary Blanks',
    goal: 'Solve 30+ fill-in-the-blank questions (Note/Sentence Completion) and all 30 built-in Summary Completion questions while practicing grammar prediction.',
    estimatedMinutes: '75–90 min',
    mockCount: 0,
    targetQuestionTypes: ['Note Completion', 'Sentence Completion', 'Summary Completion', 'Table Completion'],
    assignedDrills: [
      { drillKey: 'c14t3_reading_p2_note-completion', label: 'I14 T3 S2 · Notes', questionCount: 13 },
      { drillKey: 'c16t3_reading_p2_note-completion', label: 'I16 T3 S2 · Notes', questionCount: 13 },
      { drillKey: 'test1_reading_p2_note-completion', label: 'I15 T1 S2 · Notes', questionCount: 8 },
      { drillKey: 'c14t1_reading_p2_sentence-completion', label: 'I14 T1 S2 · Sentences', questionCount: 13 },
      { drillKey: 'c14t4_reading_p2_sentence-completion', label: 'I14 T4 S2 · Sentences', questionCount: 8 },
      { drillKey: 'c16t1_reading_p2_sentence-completion', label: 'I16 T1 S2 · Sentences', questionCount: 7 },
      { drillKey: 'c16t2_reading_p2_sentence-completion', label: 'I16 T2 S2 · Sentences', questionCount: 7 },
      { drillKey: 'test1_reading_p3_summary-completion', label: 'I15 T1 S3 · Summary', questionCount: 4 },
      { drillKey: 'test2_reading_p3_summary-completion', label: 'I15 T2 S3 · Summary', questionCount: 3 },
      { drillKey: 'test3_reading_p3_summary-completion', label: 'I15 T3 S3 · Summary', questionCount: 5 },
      { drillKey: 'test4_reading_p3_summary-completion', label: 'I15 T4 S3 · Summary', questionCount: 5 },
      { drillKey: 'c16t1_reading_p3_summary-completion', label: 'I16 T1 S3 · Summary', questionCount: 3 },
      { drillKey: 'c16t4_reading_p3_summary-completion', label: 'I16 T4 S3 · Summary', questionCount: 3 },
      { drillKey: 'c14t1_reading_p3_summary-completion', label: 'I14 T1 S3 · Summary', questionCount: 3 },
      { drillKey: 'c14t3_reading_p3_summary-completion', label: 'I14 T3 S3 · Summary', questionCount: 4 },
    ],
    drillCoverageNote: 'Includes 34 Note + 35 Sentence blanks and all 30 built-in Summary blanks.',
    synonymFocus: 'Collect verb/noun synonyms that surround blanks in both summary and note tasks.',
    keyTips: [
      'Before scanning, predict the grammar needed for each blank (noun, singular/plural, adjective, verb, number).',
      'Check the exact word limit (e.g., ONE WORD ONLY vs. NO MORE THAN TWO WORDS).',
      'Blanks almost always follow passage order — use neighboring anchors to move quickly.',
    ],
    tasks: [
      { id: 'rd2_notes', label: 'Complete 30+ Note / Sentence Completion blank questions' },
      { id: 'rd2_summary', label: 'Complete all 30 Summary Completion questions across 8 tests' },
      {
        id: 'rd2_grammar',
        label: 'Note grammar-prediction rules (articles, plural -s, word forms)',
      },
      {
        id: 'rd2_syn',
        label: 'Daily Synonym Focus: record paraphrased clues around missed blanks',
      },
    ],
    primaryAction: { kind: 'open_reading_drills', label: 'Practice Summary Blanks', questionType: 'Summary Completion' },
    secondaryAction: { kind: 'open_reading_drills', label: 'Note Completion Drills', questionType: 'Note Completion' },
    notesPlaceholder: 'Write grammar prediction tips and word-limit traps you noticed on blanks...',
  },
  {
    day: 3,
    phase: 'Question-Type Mastery',
    title: 'True / False / Not Given Mastery',
    focusLabel: '30+ TFNG Questions & Rules',
    goal: 'Practice 32 True / False / Not Given questions and write down the exact rule violated whenever you pick False instead of Not Given (or vice versa).',
    estimatedMinutes: '60 min',
    mockCount: 0,
    targetQuestionTypes: ['True / False / Not Given'],
    assignedDrills: [
      { drillKey: 'c16t3_reading_p1_true-false-not-given', label: 'I16 T3 S1 · TFNG', questionCount: 9 },
      { drillKey: 'c16t1_reading_p1_true-false-not-given', label: 'I16 T1 S1 · TFNG', questionCount: 8 },
      { drillKey: 'c14t4_reading_p3_true-false-not-given', label: 'I14 T4 S3 · TFNG', questionCount: 8 },
      { drillKey: 'test3_reading_p1_true-false-not-given', label: 'I15 T3 S1 · TFNG', questionCount: 7 },
    ],
    drillCoverageNote: '32 questions assigned above (90 built-in TFNG questions included across the Reading pack).',
    synonymFocus: 'Track qualifier words (only, always, rarely, mostly, some) and their paraphrases.',
    keyTips: [
      'TRUE = passage agrees completely. FALSE = passage directly contradicts. NOT GIVEN = missing or unprovable.',
      'Watch extreme qualifiers like "all", "only", "never", and "must" — one word often flips TRUE to FALSE/NG.',
      'Never assume from outside knowledge; verify strictly against the sentence in the text.',
    ],
    tasks: [
      { id: 'rd3_drills', label: 'Complete 32 True / False / Not Given questions (4 sets)' },
      { id: 'rd3_rules', label: 'Analyze every FALSE vs. NOT GIVEN confusion and note the rule' },
      { id: 'rd3_syn', label: 'Daily Synonym Focus: save qualifying adverbs & paraphrased claims' },
    ],
    primaryAction: { kind: 'open_reading_drills', label: 'Practice TFNG Drills', questionType: 'True / False / Not Given' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Add Synonyms to Vocab' },
    notesPlaceholder: 'Which TFNG statements tricked you? Note False vs Not Given rules to remember...',
  },
  {
    day: 4,
    phase: 'Question-Type Mastery',
    title: 'List of Headings Mastery',
    focusLabel: 'Main Idea & Paragraph Perspective',
    goal: 'Dedicate the day exclusively to List of Headings — read with a calm mind and train yourself to capture each paragraph’s central idea rather than single keywords.',
    estimatedMinutes: '50–65 min',
    mockCount: 0,
    targetQuestionTypes: ['Matching Headings'],
    assignedDrills: [
      { drillKey: 'c16t1_reading_p3_matching-headings', label: 'I16 T1 S3 · Headings', questionCount: 7 },
      { drillKey: 'test2_reading_p3_matching-headings', label: 'I15 T2 S3 · Headings', questionCount: 6 },
      { drillKey: 'c16t3_reading_p3_matching-headings', label: 'I16 T3 S3 · Headings', questionCount: 6 },
      { drillKey: 'c14t1_reading_p3_matching-headings', label: 'I14 T1 S3 · Headings', questionCount: 5 },
    ],
    drillCoverageNote: 'All 24 built-in List of Headings questions are included (add 6 from an external test if targeting 30).',
    synonymFocus: 'Note how abstract heading nouns (e.g. "decline", "origins", "solution") paraphrase concrete details.',
    keyTips: [
      'Read the paragraph FIRST and summarize its main message in 5 words before scanning the headings list.',
      'Ignore keyword-matching traps: a detail mentioned in one line is not the whole paragraph’s heading.',
      'Cross off confident headings as you go, and do the trickiest paragraph last when fewer options remain.',
    ],
    tasks: [
      { id: 'rd4_drills', label: 'Complete all 4 built-in List of Headings sets (24 questions)' },
      { id: 'rd4_extra', label: 'Retry missed headings calmly (or add 6 extra Qs from a print book)' },
      { id: 'rd4_mainidea', label: 'Write a 1-line main-idea summary for each paragraph you got wrong' },
      { id: 'rd4_syn', label: 'Daily Synonym Focus: capture abstract heading synonyms' },
    ],
    primaryAction: { kind: 'open_reading_drills', label: 'Practice List of Headings', questionType: 'Matching Headings' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Open Vocabulary' },
    notesPlaceholder: 'What keyword traps pulled you off the main idea? Note your paragraph summary notes...',
  },
  {
    day: 5,
    phase: 'Question-Type Mastery',
    title: 'Match the Information Mastery',
    focusLabel: '30+ Specific Information Questions',
    goal: 'Solve 32 Match the Information questions and learn how locating one specific detail differs from choosing a whole-paragraph heading.',
    estimatedMinutes: '65–75 min',
    mockCount: 0,
    targetQuestionTypes: ['Matching Information'],
    assignedDrills: [
      { drillKey: 'test1_reading_p1_matching-information', label: 'I15 T1 S1 · Match Info', questionCount: 8 },
      { drillKey: 'test2_reading_p1_matching-information', label: 'I15 T2 S1 · Match Info', questionCount: 8 },
      { drillKey: 'c14t1_reading_p1_matching-information', label: 'I14 T1 S1 · Match Info', questionCount: 8 },
      { drillKey: 'c14t2_reading_p3_matching-information', label: 'I14 T2 S3 · Match Info', questionCount: 8 },
    ],
    drillCoverageNote: '32 questions assigned above (78 built-in Match Info questions included across the Reading pack).',
    synonymFocus: 'Save noun/phrase categories like "a comparison", "a warning", "a financial reason", "an example".',
    keyTips: [
      'Match Information targets a specific detail, example, or claim inside one line — NOT the paragraph title.',
      'Questions are NOT in passage order; check if letters may be used more than once ("NB You may use any letter more than once").',
      'Read all statements first, spot the easiest unique anchors (numbers, names, dates), and solve them first.',
    ],
    tasks: [
      { id: 'rd5_drills', label: 'Complete 32 Match the Information questions (4 sets)' },
      { id: 'rd5_contrast', label: 'Compare Match Info vs. Headings errors from Day 4' },
      { id: 'rd5_syn', label: 'Daily Synonym Focus: save paraphrase phrases for clue types' },
    ],
    primaryAction: { kind: 'open_reading_drills', label: 'Practice Match Information', questionType: 'Matching Information' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Open Vocabulary' },
    notesPlaceholder: 'Which clues were hardest to locate? Note paraphrase patterns that hid the paragraph...',
  },
  {
    day: 6,
    phase: 'Question-Type Mastery',
    title: 'MCQs & List of People / Matching',
    focusLabel: '20 MCQs + 20 Matching Questions',
    goal: 'Practice 20 Multiple Choice and 20 List of People / Matching questions to master their distinct elimination and scanning strategies.',
    estimatedMinutes: '65–80 min',
    mockCount: 0,
    targetQuestionTypes: ['Multiple Choice', 'Matching'],
    assignedDrills: [
      { drillKey: 'c14t1_reading_p3_multiple-choice', label: 'I14 T1 S3 · MCQ', questionCount: 5 },
      { drillKey: 'c14t3_reading_p3_multiple-choice', label: 'I14 T3 S3 · MCQ', questionCount: 5 },
      { drillKey: 'c14t4_reading_p3_multiple-choice', label: 'I14 T4 S3 · MCQ', questionCount: 5 },
      { drillKey: 'c16t2_reading_p3_multiple-choice', label: 'I16 T2 S3 · MCQ', questionCount: 5 },
      { drillKey: 'c16t4_reading_p3_matching', label: 'I16 T4 S3 · Matching', questionCount: 6 },
      { drillKey: 'test3_reading_p3_matching', label: 'I15 T3 S3 · Matching', questionCount: 5 },
      { drillKey: 'test4_reading_p3_matching', label: 'I15 T4 S3 · Matching', questionCount: 5 },
      { drillKey: 'c16t3_reading_p3_matching', label: 'I16 T3 S3 · Matching', questionCount: 4 },
    ],
    drillCoverageNote: 'Exact 20 MCQ + 20 Matching / List of People questions assigned across 8 sets.',
    synonymFocus: 'Track attitude/reporting verbs (argued, doubted, claimed, warned, acknowledged) in opinions.',
    keyTips: [
      'For MCQs: locate the exact lines, answer in your own words first, then eliminate 3 wrong distractors.',
      'For List of People: scan and circle EVERY mention of each name first — someone may appear twice.',
      'Pay attention to who holds an opinion vs. who is simply quoting or disagreeing with another researcher.',
    ],
    tasks: [
      { id: 'rd6_mcq', label: 'Complete 20 Multiple Choice questions (4 sets)' },
      { id: 'rd6_match', label: 'Complete 20 Matching / List of People questions (4 sets)' },
      { id: 'rd6_weak', label: 'Choose your weakest Reading section below for targeted mock review' },
      { id: 'rd6_syn', label: 'Daily Synonym Focus: save opinion & stance verbs to Vocab' },
    ],
    primaryAction: { kind: 'open_reading_drills', label: 'Practice Reading MCQs', questionType: 'Multiple Choice' },
    secondaryAction: { kind: 'open_reading_drills', label: 'Matching / People Drills', questionType: 'Matching' },
    notesPlaceholder: 'Compare your MCQ vs. Matching accuracy. Which distractor traps caught you most?',
  },
  {
    day: 7,
    phase: 'Exam Simulation',
    title: 'Two Timed Full Mocks (Day 7)',
    focusLabel: '2 × 60-Min Reading Mocks',
    goal: 'Complete Cambridge 16 Tests 1 & 2 within 60 strict minutes each, reviewing every wrong answer and drilling your weakest question type.',
    estimatedMinutes: '140–160 min',
    mockCount: 2,
    assignedMocks: [
      { testId: 'c16t1', label: 'Timed Mock #1', badge: '60 MIN' },
      { testId: 'c16t2', label: 'Timed Mock #2', badge: '60 MIN' },
    ],
    synonymFocus: 'Extract 8–10 paraphrase pairs from the Section 3 passages of both tests.',
    keyTips: [
      'Strictly protect your clock: move on if stuck for >90 seconds and flag the question to revisit.',
      'Review WHY each error happened (synonym miss, qualifier trap, word limit, or timing rush).',
      'Take a short break between the two 60-minute mocks so focus stays sharp.',
    ],
    tasks: [
      { id: 'rd7_mock_1', label: 'Complete Cambridge 16 Test 1 (60-min timed Reading)' },
      { id: 'rd7_audit_1', label: 'Review wrong answers & note mistake types for I16 T1' },
      { id: 'rd7_mock_2', label: 'Complete Cambridge 16 Test 2 (60-min timed Reading)' },
      { id: 'rd7_audit_2', label: 'Review wrong answers & do 1 extra drill on weakest type' },
      { id: 'rd7_syn', label: 'Daily Synonym Focus: save paraphrase pairs from both tests' },
    ],
    primaryAction: { kind: 'start_reading_mock', label: 'Start I16 T1 Reading', testId: 'c16t1' },
    secondaryAction: { kind: 'open_reading_drills', label: 'Extra Weak-Type Drill' },
    notesPlaceholder: 'Log both scores out of 40 and your timing per section (S1 / S2 / S3)...',
  },
  {
    day: 8,
    phase: 'Exam Simulation',
    title: 'Two Timed Full Mocks (Day 8)',
    focusLabel: '2 × 60-Min Reading Mocks',
    goal: 'Complete Cambridge 16 Tests 3 & 4 under strict 60-minute exam conditions, sharpening speed and eliminating careless mistakes.',
    estimatedMinutes: '140–160 min',
    mockCount: 2,
    assignedMocks: [
      { testId: 'c16t3', label: 'Timed Mock #1', badge: '60 MIN' },
      { testId: 'c16t4', label: 'Timed Mock #2', badge: '60 MIN' },
    ],
    synonymFocus: 'Review saved flashcards and add 8–10 tricky synonyms from today’s mocks.',
    keyTips: [
      'Notice if your Section 3 accuracy drops from rushing — save at least 23–25 minutes for Section 3.',
      'Re-read the exact question stem after selecting an answer to confirm TRUE/FALSE/NG or word count.',
      'Log every spelling mistake (also auto-saved under Vocabulary → Spelling Mistakes).',
    ],
    tasks: [
      { id: 'rd8_mock_1', label: 'Complete Cambridge 16 Test 3 (60-min timed Reading)' },
      { id: 'rd8_audit_1', label: 'Review wrong answers & paraphrase misses for I16 T3' },
      { id: 'rd8_mock_2', label: 'Complete Cambridge 16 Test 4 (60-min timed Reading)' },
      { id: 'rd8_audit_2', label: 'Review wrong answers & extra practice on weakest type' },
      { id: 'rd8_syn', label: 'Daily Synonym Focus: review flashcards & save new synonyms' },
    ],
    primaryAction: { kind: 'start_reading_mock', label: 'Start I16 T3 Reading', testId: 'c16t3' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Review Synonyms' },
    notesPlaceholder: 'Log both scores and the top question type still costing marks...',
  },
  {
    day: 9,
    phase: 'Exam Simulation',
    title: 'Two Timed Full Mocks (Day 9)',
    focusLabel: '2 × 60-Min Reading Mocks',
    goal: 'Complete Cambridge 15 Tests 3 & 4 under strict 60-minute timing (completing 6 full timed mocks across Days 7–9) and audit every error.',
    estimatedMinutes: '140–160 min',
    mockCount: 2,
    assignedMocks: [
      { testId: 'test3', label: 'Timed Mock #1', badge: '60 MIN' },
      { testId: 'test4', label: 'Timed Mock #2', badge: '60 MIN' },
    ],
    synonymFocus: 'Run a quick 10-minute flashcard review of all synonyms saved from Days 1–9.',
    keyTips: [
      'Aim for zero blank answers — make an educated guess if the timer reaches 1 minute.',
      'Record your latest mock score on the tracker below to compare directly against Day 1.',
      'Double-check whether your weak question type from Day 1 has stabilized.',
    ],
    tasks: [
      { id: 'rd9_mock_1', label: 'Complete Cambridge 15 Test 3 (60-min timed Reading)' },
      { id: 'rd9_audit_1', label: 'Review wrong answers & paraphrase misses for I15 T3' },
      { id: 'rd9_mock_2', label: 'Complete Cambridge 15 Test 4 (60-min timed Reading)' },
      { id: 'rd9_audit_2', label: 'Review wrong answers & record final benchmark score' },
      { id: 'rd9_syn', label: 'Daily Synonym Focus: flashcard sprint on saved vocabulary' },
    ],
    primaryAction: { kind: 'start_reading_mock', label: 'Start I15 T3 Reading', testId: 'test3' },
    secondaryAction: { kind: 'open_vocabulary', label: 'Synonym Flashcards' },
    notesPlaceholder: 'Compare your Day 7–9 mock scores against your Day 1 baseline...',
  },
  {
    day: 10,
    phase: 'Final Revision',
    title: 'Full Review, Rules & Dos/Don’ts',
    focusLabel: 'All Mocks Audit & Final Revision',
    goal: 'Review and analyze all previous mock test mistakes and run a crisp final revision of rules, dos, and don’ts for every Reading question type.',
    estimatedMinutes: '60–75 min',
    mockCount: 0,
    assignedMocks: [
      { testId: 'c14t3', label: 'Optional Re-check', badge: 'OPTIONAL' },
      { testId: 'c14t4', label: 'Optional Re-check', badge: 'OPTIONAL' },
    ],
    synonymFocus: 'Final calm pass over your saved synonyms and Spelling Mistakes tab.',
    keyTips: [
      'Skip heavy cramming — review your saved Error Analysis notes from Days 1–9 calmly.',
      'Refresh 1-line rules for every type: Blanks (grammar + limit), TFNG (strict text), Headings (main idea), Match Info (specific line), MCQ (eliminate), Matching (all mentions).',
      'Walk into exam day with a clear 15 / 20 / 25 minute section pacing plan.',
    ],
    tasks: [
      { id: 'rd10_mocks', label: 'Review missed questions across all previous mock tests' },
      { id: 'rd10_rules', label: 'Revise rules & dos/don’ts for every Reading question type' },
      { id: 'rd10_spelling', label: 'Check Vocabulary → Spelling Mistakes & final synonym deck' },
      { id: 'rd10_pacing', label: 'Confirm exam-day section timing plan (S1: 15m, S2: 20m, S3: 25m)' },
    ],
    primaryAction: { kind: 'open_vocabulary', label: 'Final Synonym & Spelling Review' },
    secondaryAction: { kind: 'open_reading_drills', label: 'Optional Practice Drill' },
    notesPlaceholder: 'Write your final 5 exam-day dos and don’ts for Reading...',
  },
];

export const TOTAL_READING_PLAN_TASKS = READING_10_DAY_PLAN.reduce(
  (sum, d) => sum + d.tasks.length,
  0
);
