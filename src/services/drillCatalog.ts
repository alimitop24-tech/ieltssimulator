import {
  AnswerMap,
  DrillRecord,
  ModuleResult,
  QuestionMeta,
  QuestionTypeCategory,
  TestId,
} from '../types/exam';
import {
  ChooseTwoBlock,
  MatchBlock,
  McqBlock,
  NotesBlock,
  SentencesBlock,
  StructuredBlock,
  StructuredPart,
  TableBlock,
  TfngBlock,
} from '../types/structuredExam';
import {
  TEST_CATALOG,
  getListeningMeta,
  getReadingMeta,
} from '../data/testCatalog';
import { IELTS14_CONTENT, isIelts14TestId } from '../data/ielts14';
import { IELTS15_EXTRA_CONTENT, isIelts15ExtraTestId } from '../data/ielts15';
import { IELTS16_CONTENT, isIelts16TestId } from '../data/ielts16';
import { IELTS17_CONTENT, isIelts17TestId } from '../data/ielts17';
import {
  TEST1_GOLD_MATCH_QS,
  TEST1_MATERNITY_QS,
  TEST1_RICE_COOKERS,
  TEST1_RICE_QS,
  TEST1_SECTION3_MCQ,
  TEST1_TFNG,
} from '../data/ielts15/test1Reading';
import {
  TEST1_BIRTH_ORDER_ITEMS,
  TEST1_PART2_MCQ,
  TEST1_PART3_MCQ,
  TEST1_PART3_TWO,
  TEST1_PERSONALITY_TRAITS,
} from '../data/ielts15/test1Listening';
import {
  HEADING_LIST,
  MUSEUM_NAMES,
  SECTION1_MUSEUM_QUESTIONS,
  SECTION1_TFNG_QUESTIONS,
  SECTION3_HEADING_QUESTIONS,
  SECTION3_MCQ,
} from '../data/ielts15/test2Reading';
import {
  PART2_MAP_ITEMS,
  PART2_MCQ,
  PART3_NOVELS,
  PART3_TOPICS,
  PART3_TWO_GROUPS,
} from '../data/ielts15/test2Listening';
import { gradeModule } from '../utils/scoring';

export interface DrillSet {
  drillKey: string;
  testId: TestId;
  book: string;
  testTitle: string;
  shortTitle: string;
  module: 'listening' | 'reading';
  part: number;
  sectionLabel: string;
  questionType: QuestionTypeCategory;
  questionNumbers: number[];
  questions: QuestionMeta[];
  estimatedMinutes: number;
  blocks: StructuredBlock[];
  usesMinsterParkMap?: boolean;
  mapItems?: Array<{ q: number; label: string }>;
}

interface DrillTypeSummary {
  questionType: QuestionTypeCategory;
  module: 'reading' | 'listening' | 'mixed';
  description: string;
  totalSets: number;
  unlockedSets: number;
  totalQuestions: number;
  unlockedQuestions: number;
  avgAccuracyPct: number | null;
  attemptsCount: number;
}

const QUESTION_TYPE_DESCRIPTIONS: Record<QuestionTypeCategory, string> = {
  'True / False / Not Given':
    'Check statements strictly against facts stated in the passage without assuming.',
  'Matching Information':
    'Scan short notices, reviews, or paragraphs to locate specific details quickly.',
  'Matching Headings':
    'Identify the main idea of each paragraph rather than isolated keywords.',
  'Multiple Choice':
    'Eliminate distractors and distinguish paraphrases from the speaker or writer.',
  'Note Completion':
    'Capture exact words, numbers, or short phrases from structured notes.',
  'Table Completion':
    'Extract factual details aligned cleanly with column and row labels.',
  'Sentence Completion':
    'Fill key gaps with grammatically accurate words directly from the source.',
  'Summary Completion':
    'Follow idea flow in a condensed passage summary using exact wording.',
  Matching:
    'Link people, items, or options to the right category or viewpoint.',
  'Choose Two':
    'Identify two accurate answers together from a shared five-option list.',
  'Map Labelling':
    'Follow spatial directions accurately across park, site, or building plans.',
};

const ALL_TYPES_ORDER: QuestionTypeCategory[] = [
  'True / False / Not Given',
  'Matching Information',
  'Matching Headings',
  'Multiple Choice',
  'Note Completion',
  'Table Completion',
  'Sentence Completion',
  'Summary Completion',
  'Matching',
  'Choose Two',
  'Map Labelling',
];

function extractBlockQuestionNumbers(block: StructuredBlock): number[] {
  const nums: number[] = [];
  switch (block.type) {
    case 'notes':
      for (const sec of block.sections) {
        for (const item of sec.items) {
          for (const seg of item) {
            if (typeof seg !== 'string') nums.push(seg.q);
          }
        }
      }
      break;
    case 'table':
      for (const row of block.rows) {
        for (const cell of row) {
          for (const seg of cell) {
            if (typeof seg !== 'string') nums.push(seg.q);
          }
        }
      }
      break;
    case 'flowchart':
      for (const step of block.steps) {
        for (const seg of step) {
          if (typeof seg !== 'string') nums.push(seg.q);
        }
      }
      break;
    case 'sentences':
      for (const item of block.items) nums.push(item.q);
      break;
    case 'mcq':
      for (const q of block.questions) nums.push(q.q);
      break;
    case 'choose_two':
      nums.push(block.qRange[0], block.qRange[1]);
      break;
    case 'match':
    case 'map':
      for (const item of block.items) nums.push(item.q);
      break;
    case 'tfng':
      for (const q of block.questions) nums.push(q.q);
      break;
  }
  return nums;
}

function getStructuredBlocksForPart(
  testId: TestId,
  module: 'listening' | 'reading',
  part: number
): StructuredBlock[] {
  const content = isIelts14TestId(testId)
    ? IELTS14_CONTENT[testId]
    : isIelts16TestId(testId)
    ? IELTS16_CONTENT[testId]
    : isIelts17TestId(testId)
    ? IELTS17_CONTENT[testId]
    : isIelts15ExtraTestId(testId)
    ? IELTS15_EXTRA_CONTENT[testId]
    : null;
  if (!content) return [];
  const list: StructuredPart[] =
    module === 'listening' ? content.listeningParts : content.readingSections;
  return list.find((p) => p.part === part)?.blocks ?? [];
}

function filterBlocksByQuestionSet(
  blocks: StructuredBlock[],
  targetNums: Set<number>
): { matchedBlocks: StructuredBlock[]; coveredNums: Set<number> } {
  const matchedBlocks: StructuredBlock[] = [];
  const coveredNums = new Set<number>();

  for (const block of blocks) {
    const blockNums = extractBlockQuestionNumbers(block);
    const matching = blockNums.filter((n) => targetNums.has(n));
    if (matching.length === 0) continue;

    // If all questions in this block belong to targetNums, keep block as-is
    if (matching.length === blockNums.length) {
      matchedBlocks.push(block);
      matching.forEach((n) => coveredNums.add(n));
      continue;
    }

    // Partial match slicing for clean question-type filtering
    if (block.type === 'tfng') {
      const qs = block.questions.filter((q) => targetNums.has(q.q));
      if (qs.length > 0) {
        matchedBlocks.push({ ...block, questions: qs });
        qs.forEach((q) => coveredNums.add(q.q));
      }
    } else if (block.type === 'mcq') {
      const qs = block.questions.filter((q) => targetNums.has(q.q));
      if (qs.length > 0) {
        matchedBlocks.push({ ...block, questions: qs });
        qs.forEach((q) => coveredNums.add(q.q));
      }
    } else if (block.type === 'match') {
      const items = block.items.filter((i) => targetNums.has(i.q));
      if (items.length > 0) {
        matchedBlocks.push({ ...block, items });
        items.forEach((i) => coveredNums.add(i.q));
      }
    } else if (block.type === 'sentences') {
      const items = block.items.filter((i) => targetNums.has(i.q));
      if (items.length > 0) {
        matchedBlocks.push({ ...block, items });
        items.forEach((i) => coveredNums.add(i.q));
      }
    } else {
      // Notes/Table/Flowchart/ChooseTwo/Map: keep intact when majority match
      matchedBlocks.push(block);
      matching.forEach((n) => coveredNums.add(n));
    }
  }

  return { matchedBlocks, coveredNums };
}

function buildLegacyBlocks(
  testId: TestId,
  module: 'listening' | 'reading',
  part: number,
  questions: QuestionMeta[]
): {
  blocks: StructuredBlock[];
  coveredNums: Set<number>;
  usesMinsterParkMap?: boolean;
  mapItems?: Array<{ q: number; label: string }>;
} {
  const targetNums = new Set(questions.map((q) => q.number));
  const coveredNums = new Set<number>();
  const blocks: StructuredBlock[] = [];

  if (testId === 'test1' && module === 'reading') {
    const tfngItems = TEST1_TFNG.filter((q) => targetNums.has(q.number));
    if (tfngItems.length > 0) {
      const block: TfngBlock = {
        type: 'tfng',
        instruction: 'Choose TRUE, FALSE or NOT GIVEN according to the passage.',
        questions: tfngItems.map((q) => ({ q: q.number, text: q.prompt })),
      };
      blocks.push(block);
      tfngItems.forEach((q) => coveredNums.add(q.number));
    }

    const riceItems = TEST1_RICE_QS.filter((q) => targetNums.has(q.number));
    if (riceItems.length > 0) {
      const block: MatchBlock = {
        type: 'match',
        instruction: 'Choose the correct rice cooker review (A–E). You may use any letter more than once.',
        boxTitle: 'List of Rice Cookers',
        options: TEST1_RICE_COOKERS.map((r) => ({ key: r.key, label: r.name })),
        items: riceItems.map((q) => ({ q: q.number, label: q.prompt })),
      };
      blocks.push(block);
      riceItems.forEach((q) => coveredNums.add(q.number));
    }

    const mcqItems = TEST1_SECTION3_MCQ.filter((q) => targetNums.has(q.number));
    if (mcqItems.length > 0) {
      const block: McqBlock = {
        type: 'mcq',
        instruction: 'Choose the correct letter, A, B, C or D.',
        questions: mcqItems.map((q) => ({
          q: q.number,
          prompt: q.question,
          options: q.options.map((o) => ({ key: o.key, label: o.text })),
        })),
      };
      blocks.push(block);
      mcqItems.forEach((q) => coveredNums.add(q.number));
    }

    const goldItems = TEST1_GOLD_MATCH_QS.filter((q) => targetNums.has(q.number));
    if (goldItems.length > 0) {
      const block: MatchBlock = {
        type: 'match',
        instruction: 'Match each statement with the correct letter, A–D.',
        options: ['A', 'B', 'C', 'D'].map((k) => ({ key: k, label: k })),
        items: goldItems.map((q) => ({ q: q.number, label: q.prompt })),
      };
      blocks.push(block);
      goldItems.forEach((q) => coveredNums.add(q.number));
    }

    const maternityItems = TEST1_MATERNITY_QS.filter((q) => targetNums.has(q.number));
    if (maternityItems.length > 0) {
      const block: SentencesBlock = {
        type: 'sentences',
        instruction: 'Complete each sentence using words from the text.',
        items: maternityItems.map((q) => ({
          q: q.number,
          segments: splitPromptIntoSegments(q.prompt, q.number),
        })),
      };
      blocks.push(block);
      maternityItems.forEach((q) => coveredNums.add(q.number));
    }
  }

  if (testId === 'test1' && module === 'listening') {
    const p1NotesItems = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((n) => targetNums.has(n));
    if (p1NotesItems.length > 0 && part === 1) {
      blocks.push({
        type: 'notes',
        title: 'Bankside Recruitment Agency',
        instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
        sections: [
          {
            items: [
              ['Address of agency: 497 Eastside, Docklands'],
              ['Name of agent: Becky ', { q: 1, width: 'md' }],
              ['Phone number: 07866 510333'],
              ['Best to call her in the ', { q: 2, width: 'md' }],
            ],
          },
          {
            heading: 'Typical jobs',
            items: [
              ['Clerical and admin roles, mainly in the finance industry'],
              ['Must have good ', { q: 3, width: 'md' }, ' skills'],
              ['Jobs are usually for at least one ', { q: 4, width: 'md' }],
              ['Pay is usually £ ', { q: 5, width: 'sm', placeholder: 'Number' }, ' per hour'],
            ],
          },
          {
            heading: 'Registration process',
            items: [
              ['Wear a ', { q: 6, width: 'md' }, ' to the interview'],
              ['Must bring your ', { q: 7, width: 'md' }, ' to the interview'],
              ["They will ask questions about each applicant's ", { q: 8, width: 'md' }],
            ],
          },
          {
            heading: 'Advantages of using an agency',
            items: [
              ['The ', { q: 9, width: 'md' }, ' you receive at interview will benefit you'],
              ['Will get access to vacancies which are not advertised'],
              ['Less ', { q: 10, width: 'md' }, ' is involved in applying for jobs'],
            ],
          },
        ],
      });
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach((n) => {
        if (targetNums.has(n)) coveredNums.add(n);
      });
    }

    const p2Mcq = TEST1_PART2_MCQ.filter((q) => targetNums.has(q.number));
    if (p2Mcq.length > 0) {
      blocks.push({
        type: 'mcq',
        instruction: 'Choose the correct letter, A, B or C.',
        questions: p2Mcq.map((q) => ({
          q: q.number,
          prompt: q.question,
          options: q.options.map((o) => ({ key: o.key, label: o.text })),
        })),
      });
      p2Mcq.forEach((q) => coveredNums.add(q.number));
    }

    const p2TableItems = [15, 16, 17, 18, 19, 20].filter((n) => targetNums.has(n));
    if (p2TableItems.length > 0 && part === 2) {
      blocks.push({
        type: 'table',
        title: 'Timetable for Isle of Man holiday',
        instruction: 'Write ONE WORD AND/OR A NUMBER for each answer.',
        headers: ['Day', 'Activity', 'Notes'],
        rows: [
          [
            ['Day 1'],
            ['Arrive'],
            ['Introduction by manager\nHotel dining room has view of the ', { q: 15, width: 'md' }],
          ],
          [
            ['Day 2'],
            ['Tynwald Exhibition and Peel'],
            ['Tynwald may have been founded in ', { q: 16, width: 'md', placeholder: 'Year' }, ' not 979.'],
          ],
          [
            ['Day 3'],
            ['Trip to Snaefell'],
            ['Travel along promenade in a tram; train to Laxey; train to the ', { q: 17, width: 'md' }, ' of Snaefell'],
          ],
          [
            ['Day 4'],
            ['Free day'],
            ['Company provides a ', { q: 18, width: 'md' }, ' for local transport and heritage sites.'],
          ],
          [
            ['Day 5'],
            ['Take the ', { q: 19, width: 'md' }, ' railway train from Douglas to Port Erin'],
            ['Free time, then coach to Castletown — former ', { q: 20, width: 'md' }, ' has old castle.'],
          ],
        ],
      });
      [15, 16, 17, 18, 19, 20].forEach((n) => {
        if (targetNums.has(n)) coveredNums.add(n);
      });
    }

    const birthItems = TEST1_BIRTH_ORDER_ITEMS.filter((q) => targetNums.has(q.number));
    if (birthItems.length > 0) {
      blocks.push({
        type: 'match',
        instruction: 'Choose SIX answers from the box and write the correct letter, A–H.',
        boxTitle: 'Personality traits',
        options: TEST1_PERSONALITY_TRAITS.map((t) => ({ key: t.key, label: t.label })),
        items: birthItems.map((q) => ({ q: q.number, label: q.label })),
      });
      birthItems.forEach((q) => coveredNums.add(q.number));
    }

    const p3Mcq = TEST1_PART3_MCQ.filter((q) => targetNums.has(q.number));
    if (p3Mcq.length > 0) {
      blocks.push({
        type: 'mcq',
        instruction: 'Choose the correct letter, A, B or C.',
        questions: p3Mcq.map((q) => ({
          q: q.number,
          prompt: q.question,
          options: q.options.map((o) => ({ key: o.key, label: o.text })),
        })),
      });
      p3Mcq.forEach((q) => coveredNums.add(q.number));
    }

    if (targetNums.has(TEST1_PART3_TWO.numbers[0]) || targetNums.has(TEST1_PART3_TWO.numbers[1])) {
      const ct: ChooseTwoBlock = {
        type: 'choose_two',
        qRange: TEST1_PART3_TWO.numbers,
        instruction: 'Choose TWO letters, A–E.',
        prompt: TEST1_PART3_TWO.prompt,
        options: TEST1_PART3_TWO.options.map((o) => ({ key: o.key, label: o.text })),
      };
      blocks.push(ct);
      coveredNums.add(TEST1_PART3_TWO.numbers[0]);
      coveredNums.add(TEST1_PART3_TWO.numbers[1]);
    }
  }

  if (testId === 'test2' && module === 'reading') {
    const tfngItems = SECTION1_TFNG_QUESTIONS.filter((q) => targetNums.has(q.number));
    if (tfngItems.length > 0) {
      blocks.push({
        type: 'tfng',
        instruction: 'Choose TRUE, FALSE or NOT GIVEN according to the passage.',
        questions: tfngItems.map((q) => ({ q: q.number, text: q.prompt })),
      });
      tfngItems.forEach((q) => coveredNums.add(q.number));
    }

    const museumItems = SECTION1_MUSEUM_QUESTIONS.filter((q) => targetNums.has(q.number));
    if (museumItems.length > 0) {
      blocks.push({
        type: 'match',
        instruction: 'Choose the correct museum (A–E). You may use any letter more than once.',
        boxTitle: 'Local Museums',
        options: MUSEUM_NAMES.map((m) => ({ key: m.key, label: m.name })),
        items: museumItems.map((q) => ({ q: q.number, label: q.prompt })),
      });
      museumItems.forEach((q) => coveredNums.add(q.number));
    }

    const s2TableItems = [15, 16, 17, 18, 19, 20].filter((n) => targetNums.has(n));
    if (s2TableItems.length > 0 && part === 2) {
      blocks.push({
        type: 'table',
        title: 'Safety for Plumbers',
        instruction: 'Complete the table below. Choose NO MORE THAN ONE WORD from the text for each answer.',
        headers: ['Type of danger', 'Examples', 'Risks involved', 'Necessary action'],
        rows: [
          [
            ['Biohazard'],
            [{ q: 15, width: 'md' }, ', mould, bacteria, algae'],
            ['can lead to disease and death'],
            ['use protective clothing and equipment'],
          ],
          [
            ['Confined spaces'],
            ['contaminants e.g. gases, vapours and dusts'],
            ['injury from fire or explosion'],
            ['follow Safe Work code of practice'],
          ],
          [
            ['Confined spaces'],
            ['high concentrations of harmful airborne contaminants e.g. carbon monoxide'],
            [{ q: 16, width: 'md' }],
            ['follow Safe Work code of practice'],
          ],
          [
            ['Confined spaces'],
            ['water'],
            [{ q: 17, width: 'md' }],
            ['cut off water sources'],
          ],
          [
            ['Electricity'],
            ['metal pipes which are conductive'],
            ['death from electrocution'],
            [
              '– use insulated ',
              { q: 18, width: 'md' },
              ' and appropriate equipment\n– ensure equipment has ',
              { q: 19, width: 'md' },
              ' on to show it is safe\n– make sure electricity has been ',
              { q: 20, width: 'md' },
            ],
          ],
        ],
      });
      [15, 16, 17, 18, 19, 20].forEach((n) => {
        if (targetNums.has(n)) coveredNums.add(n);
      });
    }

    const headingItems = SECTION3_HEADING_QUESTIONS.filter((q) => targetNums.has(q.number));
    if (headingItems.length > 0) {
      blocks.push({
        type: 'match',
        instruction: 'Choose the correct heading for each section from the list below.',
        boxTitle: 'List of Headings',
        options: HEADING_LIST.map((h) => ({ key: h.key, label: h.text })),
        items: headingItems.map((q) => ({ q: q.number, label: q.prompt })),
        selectLabel: 'Choose heading...',
      });
      headingItems.forEach((q) => coveredNums.add(q.number));
    }

    const mcqItems = SECTION3_MCQ.filter((q) => targetNums.has(q.number));
    if (mcqItems.length > 0) {
      blocks.push({
        type: 'mcq',
        instruction: 'Choose the correct letter, A, B, C or D.',
        questions: mcqItems.map((q) => ({
          q: q.number,
          prompt: q.question,
          options: q.options.map((o) => ({ key: o.key, label: o.text })),
        })),
      });
      mcqItems.forEach((q) => coveredNums.add(q.number));
    }
  }

  if (testId === 'test2' && module === 'listening') {
    const p1TableItems = [1, 2, 3, 4].filter((n) => targetNums.has(n));
    if (p1TableItems.length > 0 && part === 1) {
      blocks.push({
        type: 'table',
        title: 'Festival information',
        instruction: 'Complete the table below. Write ONE WORD AND/OR A NUMBER for each answer.',
        headers: ['Date', 'Type of event', 'Details'],
        rows: [
          [['17th'], ['a concert'], ['performers from Canada']],
          [['18th'], ['a ballet'], ['company called ', { q: 1, width: 'md' }]],
          [
            ['19th–20th (afternoon)'],
            ['a play'],
            ['type of play: a comedy called Jemima\nhas had a good ', { q: 2, width: 'md' }],
          ],
          [
            ['20th (evening)'],
            ['a ', { q: 3, width: 'sm' }, ' show'],
            ['show is called ', { q: 4, width: 'md' }],
          ],
        ],
      });
      [1, 2, 3, 4].forEach((n) => {
        if (targetNums.has(n)) coveredNums.add(n);
      });
    }

    const p1NotesItems = [5, 6, 7, 8, 9, 10].filter((n) => targetNums.has(n));
    if (p1NotesItems.length > 0 && part === 1) {
      blocks.push({
        type: 'notes',
        title: 'Workshops and outdoor activities',
        instruction: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
        sections: [
          {
            heading: 'Workshops',
            items: [
              ['Making ', { q: 5, width: 'md' }, ' food'],
              ['(children only) Making ', { q: 6, width: 'md' }],
              ['(adults only) Making toys from ', { q: 7, width: 'md' }, ' using various tools'],
            ],
          },
          {
            heading: 'Outdoor activities',
            items: [
              ['Swimming in the ', { q: 8, width: 'md' }],
              ['Walking in the woods, led by an expert on ', { q: 9, width: 'md' }],
              ["See the festival organiser's ", { q: 10, width: 'md' }, ' for more information'],
            ],
          },
        ],
      });
      [5, 6, 7, 8, 9, 10].forEach((n) => {
        if (targetNums.has(n)) coveredNums.add(n);
      });
    }

    const p2Mcq = PART2_MCQ.filter((q) => targetNums.has(q.number));
    if (p2Mcq.length > 0) {
      blocks.push({
        type: 'mcq',
        instruction: 'Choose the correct letter, A, B or C.',
        questions: p2Mcq.map((q) => ({
          q: q.number,
          prompt: q.question,
          options: q.options.map((o) => ({ key: o.key, label: o.text })),
        })),
      });
      p2Mcq.forEach((q) => coveredNums.add(q.number));
    }

    const mapItems = PART2_MAP_ITEMS.filter((q) => targetNums.has(q.number));
    if (mapItems.length > 0 && part === 2) {
      mapItems.forEach((q) => coveredNums.add(q.number));
      return {
        blocks,
        coveredNums,
        usesMinsterParkMap: true,
        mapItems: mapItems.map((m) => ({ q: m.number, label: m.label })),
      };
    }

    for (const grp of PART3_TWO_GROUPS) {
      if (targetNums.has(grp.numbers[0]) || targetNums.has(grp.numbers[1])) {
        blocks.push({
          type: 'choose_two',
          qRange: grp.numbers,
          instruction: 'Choose TWO letters, A–E.',
          prompt: grp.prompt,
          options: grp.options.map((o) => ({ key: o.key, label: o.text })),
        });
        coveredNums.add(grp.numbers[0]);
        coveredNums.add(grp.numbers[1]);
      }
    }

    const novels = PART3_NOVELS.filter((q) => targetNums.has(q.number));
    if (novels.length > 0) {
      blocks.push({
        type: 'match',
        instruction: 'Choose the correct letter, A–H, next to each novel.',
        boxTitle: 'Topics',
        options: PART3_TOPICS.map((t) => ({ key: t.key, label: t.label })),
        items: novels.map((n) => ({ q: n.number, label: n.title })),
      });
      novels.forEach((q) => coveredNums.add(q.number));
    }
  }

  return { blocks, coveredNums };
}

function splitPromptIntoSegments(prompt: string, qNum: number) {
  const marker = /_{2,}/;
  if (!marker.test(prompt)) {
    return [prompt, ' ', { q: qNum, width: 'md' as const }];
  }
  const parts = prompt.split(marker);
  const segs: Array<string | { q: number; width: 'md' }> = [];
  parts.forEach((p, idx) => {
    if (p) segs.push(p);
    if (idx === 0) segs.push({ q: qNum, width: 'md' });
    else if (idx < parts.length - 1) segs.push(' _____ ');
  });
  return segs;
}

function buildFallbackBlock(questions: QuestionMeta[]): StructuredBlock {
  const hasPipes = questions.some((q) => q.prompt.includes('|'));
  if (hasPipes) {
    const rawCols = questions.map((q) => q.prompt.split('|').map((c) => c.trim()));
    const colCount = Math.max(2, ...rawCols.map((c) => c.length));
    const headers =
      colCount === 3
        ? ['Date / Category', 'Event / Topic', 'Details']
        : Array.from({ length: colCount }, (_, i) => `Column ${i + 1}`);

    const rows = questions.map((q) => {
      const parts = q.prompt.split('|').map((c) => c.trim());
      while (parts.length < colCount) parts.push('');
      return parts.map((cell) => {
        if (/_{2,}/.test(cell)) {
          return splitPromptIntoSegments(cell, q.number);
        }
        return [cell];
      });
    });

    return {
      type: 'table',
      title: questions[0]?.sectionLabel ?? 'Table Completion',
      instruction: 'Complete the table below. Type your exact answer for each question.',
      headers,
      rows,
    };
  }

  return {
    type: 'sentences',
    instruction: 'Type your exact answer for each question below.',
    items: questions.map((q) => ({
      q: q.number,
      segments: splitPromptIntoSegments(q.prompt, q.number),
    })),
  };
}

function buildDrillSet(
  testId: TestId,
  module: 'listening' | 'reading',
  part: number,
  questionType: QuestionTypeCategory,
  questions: QuestionMeta[]
): DrillSet {
  const testInfo = TEST_CATALOG.find((t) => t.id === testId) ?? TEST_CATALOG[0];
  const sorted = [...questions].sort((a, b) => a.number - b.number);
  const firstLabel = sorted[0]?.sectionLabel ?? `${module === 'reading' ? 'Section' : 'Part'} ${part}`;
  const targetNums = new Set(sorted.map((q) => q.number));
  const slugType = questionType.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const drillKey = `${testId}_${module}_p${part}_${slugType}`;

  const isLegacy = testId === 'test1' || testId === 'test2';
  let blocks: StructuredBlock[] = [];
  let coveredNums = new Set<number>();
  let usesMinsterParkMap = false;
  let mapItems: Array<{ q: number; label: string }> | undefined;

  if (isLegacy) {
    const legacy = buildLegacyBlocks(testId, module, part, sorted);
    blocks = legacy.blocks;
    coveredNums = legacy.coveredNums;
    usesMinsterParkMap = Boolean(legacy.usesMinsterParkMap);
    mapItems = legacy.mapItems;
  } else {
    const structured = getStructuredBlocksForPart(testId, module, part);
    const filtered = filterBlocksByQuestionSet(structured, targetNums);
    blocks = filtered.matchedBlocks;
    coveredNums = filtered.coveredNums;
  }

  const uncovered = sorted.filter((q) => !coveredNums.has(q.number));
  if (uncovered.length > 0 && !usesMinsterParkMap) {
    blocks.push(buildFallbackBlock(uncovered));
  }

  const perQ = module === 'reading' ? 1.5 : 1.0;
  const estimatedMinutes = Math.max(3, Math.ceil(sorted.length * perQ));

  return {
    drillKey,
    testId,
    book: testInfo.book,
    testTitle: testInfo.title,
    shortTitle: testInfo.shortTitle,
    module,
    part,
    sectionLabel: firstLabel,
    questionType,
    questionNumbers: sorted.map((q) => q.number),
    questions: sorted,
    estimatedMinutes,
    blocks,
    usesMinsterParkMap,
    mapItems,
  };
}

let cachedCatalog: DrillSet[] | null = null;

export function getAllDrillSets(): DrillSet[] {
  if (cachedCatalog) return cachedCatalog;

  const sets: DrillSet[] = [];
  for (const test of TEST_CATALOG) {
    const modules: Array<['reading' | 'listening', QuestionMeta[]]> = [
      ['reading', getReadingMeta(test.id)],
      ['listening', getListeningMeta(test.id)],
    ];
    for (const [mod, metaList] of modules) {
      const grouped = new Map<string, QuestionMeta[]>();
      for (const q of metaList) {
        const key = `${q.part}::${q.type}`;
        const arr = grouped.get(key) ?? [];
        arr.push(q);
        grouped.set(key, arr);
      }
      for (const [, qs] of grouped.entries()) {
        if (qs.length === 0) continue;
        sets.push(buildDrillSet(test.id, mod, qs[0].part, qs[0].type, qs));
      }
    }
  }

  cachedCatalog = sets;
  return sets;
}

export function buildRetryDrillSet(baseSet: DrillSet, missedNumbers: number[]): DrillSet {
  const missedSet = new Set(missedNumbers);
  const missedQuestions = baseSet.questions.filter((q) => missedSet.has(q.number));
  const reopened = buildDrillSet(
    baseSet.testId,
    baseSet.module,
    baseSet.part,
    baseSet.questionType,
    missedQuestions
  );
  return {
    ...reopened,
    drillKey: baseSet.drillKey,
    sectionLabel: `${baseSet.sectionLabel} · Retry Missed`,
  };
}

export function gradeDrillSet(
  questions: QuestionMeta[],
  answers: AnswerMap,
  flagged: Record<number, boolean>,
  timeSpentSeconds: number,
  module: 'listening' | 'reading'
): { result: ModuleResult; accuracyPct: number } {
  const result = gradeModule(module, questions, answers, flagged, timeSpentSeconds);
  const accuracyPct =
    result.totalQuestions > 0
      ? Math.round((result.rawScore / result.totalQuestions) * 100)
      : 0;
  return { result, accuracyPct };
}

export function computeDrillTypeSummaries(
  allSets: DrillSet[],
  unlockedTestIds: ReadonlySet<TestId>,
  freeTestIds: ReadonlySet<TestId>,
  history: DrillRecord[],
  moduleFilter: 'all' | 'reading' | 'listening',
  testFilter: 'all' | TestId
): DrillTypeSummary[] {
  const relevantSets = allSets.filter((s) => {
    if (moduleFilter !== 'all' && s.module !== moduleFilter) return false;
    if (testFilter !== 'all' && s.testId !== testFilter) return false;
    return true;
  });

  const relevantHistory = history.filter((h) => {
    if (moduleFilter !== 'all' && h.module !== moduleFilter) return false;
    return true;
  });

  const summaries: DrillTypeSummary[] = [];

  for (const type of ALL_TYPES_ORDER) {
    const sets = relevantSets.filter((s) => s.questionType === type);
    if (sets.length === 0) continue;

    const unlocked = sets.filter(
      (s) => freeTestIds.has(s.testId) || unlockedTestIds.has(s.testId)
    );
    const mods = new Set(sets.map((s) => s.module));
    const moduleKind: 'reading' | 'listening' | 'mixed' =
      mods.size === 2 ? 'mixed' : mods.has('reading') ? 'reading' : 'listening';

    const typeHistory = relevantHistory.filter((h) => h.questionType === type);
    const totalCorrect = typeHistory.reduce((acc, r) => acc + r.rawScore, 0);
    const totalQ = typeHistory.reduce((acc, r) => acc + r.totalQuestions, 0);
    const avgAccuracyPct = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : null;

    summaries.push({
      questionType: type,
      module: moduleKind,
      description: QUESTION_TYPE_DESCRIPTIONS[type],
      totalSets: sets.length,
      unlockedSets: unlocked.length,
      totalQuestions: sets.reduce((sum, s) => sum + s.questions.length, 0),
      unlockedQuestions: unlocked.reduce((sum, s) => sum + s.questions.length, 0),
      avgAccuracyPct,
      attemptsCount: typeHistory.length,
    });
  }

  return summaries;
}

export function getWeakestDrillType(
  history: DrillRecord[]
): { questionType: QuestionTypeCategory; module: 'reading' | 'listening'; accuracyPct: number; attempts: number } | null {
  const buckets = new Map<
    string,
    { questionType: QuestionTypeCategory; module: 'reading' | 'listening'; correct: number; total: number; attempts: number }
  >();
  for (const r of history) {
    const key = `${r.module}::${r.questionType}`;
    const b = buckets.get(key) ?? {
      questionType: r.questionType,
      module: r.module,
      correct: 0,
      total: 0,
      attempts: 0,
    };
    b.correct += r.rawScore;
    b.total += r.totalQuestions;
    b.attempts += 1;
    buckets.set(key, b);
  }
  const candidates = Array.from(buckets.values())
    .filter((b) => b.total >= 2)
    .map((b) => ({
      questionType: b.questionType,
      module: b.module,
      accuracyPct: Math.round((b.correct / b.total) * 100),
      attempts: b.attempts,
    }))
    .filter((c) => c.accuracyPct < 100);

  if (candidates.length === 0) return null;
  candidates.sort((a, b) => a.accuracyPct - b.accuracyPct || b.attempts - a.attempts);
  return candidates[0];
}
