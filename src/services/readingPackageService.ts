import { QuestionMeta, QuestionTypeCategory, TestId } from '../types/exam';
import { StructuredBlock, StructuredPart } from '../types/structuredExam';

export interface TypedPassageBlock {
  type: 'paragraph' | 'section' | 'subheading' | 'subheading_inline' | 'list' | 'footnote';
  label?: string;
  title?: string;
  text: string;
  items?: string[];
}

export interface TypedPassage {
  id: string;
  section: 1 | 2 | 3;
  questionRange: [number, number];
  title: string;
  subtitle?: string;
  instruction: string;
  blocks: TypedPassageBlock[];
}

export interface ReadingQuestionMetaJson {
  number: number;
  part: 1 | 2 | 3;
  sectionLabel: string;
  type: QuestionTypeCategory;
  prompt: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  explanation: string;
  pairGroup?: number[];
}

export interface ReadingTestPackage {
  version: 1;
  testId?: TestId;
  title?: string;
  topicsSummary?: string;
  passages: TypedPassage[];
  sections: StructuredPart[];
  questions: ReadingQuestionMetaJson[];
}

export const READING_PACKAGE_EVENT = 'reading-package-changed';

const VALID_QUESTION_TYPES: ReadonlySet<string> = new Set<QuestionTypeCategory>([
  'Table Completion',
  'Note Completion',
  'Sentence Completion',
  'Multiple Choice',
  'Map Labelling',
  'Choose Two',
  'Matching',
  'True / False / Not Given',
  'Matching Information',
  'Matching Headings',
  'Summary Completion',
]);

const QUESTION_TYPE_BY_LOWER = new Map<string, QuestionTypeCategory>(
  Array.from(VALID_QUESTION_TYPES).map((t) => [t.toLowerCase(), t as QuestionTypeCategory])
);

function normalizeReadingQuestionType(rawType: unknown): QuestionTypeCategory {
  if (typeof rawType !== 'string') return 'Note Completion';
  const trimmed = rawType.trim();
  if (VALID_QUESTION_TYPES.has(trimmed)) {
    return trimmed as QuestionTypeCategory;
  }
  const lower = trimmed.toLowerCase().replace(/\s+/g, ' ');
  const direct = QUESTION_TYPE_BY_LOWER.get(lower);
  if (direct) return direct;

  if (
    lower.includes('true') ||
    lower.includes('false') ||
    lower.includes('yes / no') ||
    lower.includes('yes/no') ||
    lower === 'tfng' ||
    lower === 'ynng'
  ) {
    return 'True / False / Not Given';
  }
  if (lower.includes('heading')) {
    return 'Matching Headings';
  }
  if (lower.includes('paragraph') || lower.includes('information') || lower.includes('section')) {
    return 'Matching Information';
  }
  if (lower.includes('matching') || lower.includes('match')) {
    return 'Matching';
  }
  if (lower.includes('choose two') || lower.includes('two letters')) {
    return 'Choose Two';
  }
  if (lower.includes('multiple choice') || lower === 'mcq') {
    return 'Multiple Choice';
  }
  if (lower.includes('summary')) {
    return 'Summary Completion';
  }
  if (lower.includes('table')) {
    return 'Table Completion';
  }
  if (lower.includes('short-answer') || lower.includes('short answer') || lower.includes('sentence')) {
    return 'Sentence Completion';
  }
  return 'Note Completion';
}

const VALID_PASSAGE_BLOCK_TYPES = new Set([
  'paragraph',
  'section',
  'subheading',
  'subheading_inline',
  'list',
  'footnote',
]);

const VALID_STRUCTURED_BLOCK_TYPES = new Set([
  'notes',
  'table',
  'flowchart',
  'sentences',
  'mcq',
  'choose_two',
  'match',
  'map',
  'tfng',
  'summary',
]);

interface CachedEntry {
  source: 'custom' | 'static';
  pkg: ReadingTestPackage;
}

const packageCache = new Map<TestId, CachedEntry>();
const staticAttempted = new Set<TestId>();
const pendingFetches = new Map<TestId, Promise<ReadingTestPackage | null>>();

function notifyPackageChanged(testId: TestId): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(READING_PACKAGE_EVENT, { detail: { testId } }));
  }
}

export function getReadingStaticJsonUrl(testId: TestId): string {
  return `/assets/reading/${testId}.json`;
}

export function validateReadingPackage(
  raw: unknown
): { ok: true; data: ReadingTestPackage; warnings: string[] } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'JSON root must be an object with passages, sections, and questions.' };
  }

  const obj = raw as Record<string, unknown>;
  const warnings: string[] = [];

  if (!Array.isArray(obj.passages) || obj.passages.length === 0) {
    return { ok: false, error: 'Missing or empty "passages" array.' };
  }

  const passages: TypedPassage[] = [];
  for (let i = 0; i < obj.passages.length; i++) {
    const p = obj.passages[i] as Record<string, unknown> | null;
    if (!p || typeof p !== 'object') {
      return { ok: false, error: `Passage at index ${i} must be an object.` };
    }
    const sec = Number(p.section);
    if (sec !== 1 && sec !== 2 && sec !== 3) {
      return { ok: false, error: `Passage "${String(p.id ?? i)}" must have section 1, 2, or 3.` };
    }
    if (typeof p.id !== 'string' || !p.id.trim()) {
      return { ok: false, error: `Passage at index ${i} is missing a string "id".` };
    }
    if (typeof p.title !== 'string' || !p.title.trim()) {
      return { ok: false, error: `Passage "${p.id}" is missing a "title".` };
    }
    const qr = p.questionRange;
    if (
      !Array.isArray(qr) ||
      qr.length !== 2 ||
      typeof qr[0] !== 'number' ||
      typeof qr[1] !== 'number'
    ) {
      return {
        ok: false,
        error: `Passage "${p.id}" needs "questionRange": [start, end].`,
      };
    }
    if (!Array.isArray(p.blocks) || p.blocks.length === 0) {
      return { ok: false, error: `Passage "${p.id}" must include a non-empty "blocks" array.` };
    }
    const cleanBlocks: TypedPassageBlock[] = [];
    for (let bIdx = 0; bIdx < p.blocks.length; bIdx++) {
      const b = p.blocks[bIdx] as Record<string, unknown> | null;
      if (!b || typeof b !== 'object') {
        return { ok: false, error: `Passage "${p.id}" block ${bIdx} must be an object.` };
      }
      const bType = typeof b.type === 'string' && VALID_PASSAGE_BLOCK_TYPES.has(b.type)
        ? (b.type as TypedPassageBlock['type'])
        : 'paragraph';
      const bText = typeof b.text === 'string' ? b.text : '';
      const bItems = Array.isArray(b.items)
        ? b.items.filter((x): x is string => typeof x === 'string')
        : undefined;
      if (!bText && (!bItems || bItems.length === 0)) {
        return {
          ok: false,
          error: `Passage "${p.id}" block ${bIdx} needs "text" or "items".`,
        };
      }
      cleanBlocks.push({
        type: bType,
        label: typeof b.label === 'string' ? b.label : undefined,
        title: typeof b.title === 'string' ? b.title : undefined,
        text: bText,
        items: bItems,
      });
    }

    passages.push({
      id: p.id.trim(),
      section: sec,
      questionRange: [qr[0], qr[1]],
      title: p.title.trim(),
      subtitle: typeof p.subtitle === 'string' ? p.subtitle : undefined,
      instruction: typeof p.instruction === 'string' ? p.instruction : '',
      blocks: cleanBlocks,
    });
  }

  for (const sec of [1, 2, 3] as const) {
    if (!passages.some((p) => p.section === sec)) {
      return { ok: false, error: `Passages must include at least one passage for Section ${sec}.` };
    }
  }

  if (!Array.isArray(obj.sections) || obj.sections.length === 0) {
    return { ok: false, error: 'Missing or empty "sections" array.' };
  }

  const sections: StructuredPart[] = [];
  for (let i = 0; i < obj.sections.length; i++) {
    const s = obj.sections[i] as Record<string, unknown> | null;
    if (!s || typeof s !== 'object') {
      return { ok: false, error: `Section at index ${i} must be an object.` };
    }
    const partNum = Number(s.part);
    if (partNum !== 1 && partNum !== 2 && partNum !== 3) {
      return { ok: false, error: `Section at index ${i} must have "part": 1, 2, or 3.` };
    }
    const qr = s.questionRange;
    if (
      !Array.isArray(qr) ||
      qr.length !== 2 ||
      typeof qr[0] !== 'number' ||
      typeof qr[1] !== 'number'
    ) {
      return {
        ok: false,
        error: `Section ${partNum} needs "questionRange": [start, end].`,
      };
    }
    if (!Array.isArray(s.blocks) || s.blocks.length === 0) {
      return { ok: false, error: `Section ${partNum} needs at least one question block.` };
    }
    for (let bIdx = 0; bIdx < s.blocks.length; bIdx++) {
      const blk = s.blocks[bIdx] as Record<string, unknown> | null;
      if (!blk || typeof blk.type !== 'string' || !VALID_STRUCTURED_BLOCK_TYPES.has(blk.type)) {
        return {
          ok: false,
          error: `Section ${partNum} block ${bIdx} has unsupported type "${String(blk?.type ?? '')}".`,
        };
      }
    }
    sections.push({
      part: partNum,
      label: typeof s.label === 'string' && s.label.trim() ? s.label : `Section ${partNum}`,
      title: typeof s.title === 'string' ? s.title : `Questions ${qr[0]}–${qr[1]}`,
      questionRange: [qr[0], qr[1]],
      blocks: s.blocks as StructuredBlock[],
    });
  }

  for (const partNum of [1, 2, 3]) {
    if (!sections.some((s) => s.part === partNum)) {
      return { ok: false, error: `Sections must include Section ${partNum} (part: ${partNum}).` };
    }
  }

  if (!Array.isArray(obj.questions) || obj.questions.length === 0) {
    return { ok: false, error: 'Missing or empty "questions" answer key array.' };
  }

  const questions: ReadingQuestionMetaJson[] = [];
  const seenNumbers = new Set<number>();
  for (let i = 0; i < obj.questions.length; i++) {
    const q = obj.questions[i] as Record<string, unknown> | null;
    if (!q || typeof q !== 'object') {
      return { ok: false, error: `Question meta at index ${i} must be an object.` };
    }
    const num = Number(q.number);
    if (!Number.isInteger(num) || num < 1 || num > 40) {
      return { ok: false, error: `Question number "${String(q.number)}" must be an integer 1–40.` };
    }
    if (seenNumbers.has(num)) {
      return { ok: false, error: `Duplicate question entry for Question ${num}.` };
    }
    seenNumbers.add(num);

    const partNum = Number(q.part);
    const resolvedPart: 1 | 2 | 3 =
      partNum === 1 || partNum === 2 || partNum === 3
        ? partNum
        : num <= 14
        ? 1
        : num <= 27
        ? 2
        : 3;

    const qType: QuestionTypeCategory = normalizeReadingQuestionType(q.type);

    const acceptedAnswers = Array.isArray(q.acceptedAnswers)
      ? q.acceptedAnswers
          .filter((a): a is string => typeof a === 'string' && a.trim().length > 0)
          .map((a) => a.trim().toLowerCase())
      : typeof q.displayAnswer === 'string' && q.displayAnswer.trim()
      ? [q.displayAnswer.trim().toLowerCase()]
      : [];

    if (acceptedAnswers.length === 0) {
      return { ok: false, error: `Question ${num} must include at least one accepted answer.` };
    }

    const displayAnswer =
      typeof q.displayAnswer === 'string' && q.displayAnswer.trim()
        ? q.displayAnswer.trim()
        : acceptedAnswers[0];

    questions.push({
      number: num,
      part: resolvedPart,
      sectionLabel:
        typeof q.sectionLabel === 'string' && q.sectionLabel.trim()
          ? q.sectionLabel.trim()
          : `Section ${resolvedPart}`,
      type: qType,
      prompt: typeof q.prompt === 'string' ? q.prompt : `Question ${num}`,
      acceptedAnswers,
      displayAnswer,
      explanation: typeof q.explanation === 'string' ? q.explanation : '',
      pairGroup: Array.isArray(q.pairGroup)
        ? q.pairGroup.filter((n): n is number => typeof n === 'number')
        : undefined,
    });
  }

  questions.sort((a, b) => a.number - b.number);
  if (questions.length !== 40) {
    warnings.push(`Contains ${questions.length} of 40 questions (standard IELTS Reading has 40).`);
  }

  return {
    ok: true,
    warnings,
    data: {
      version: 1,
      testId: typeof obj.testId === 'string' ? (obj.testId as TestId) : undefined,
      title: typeof obj.title === 'string' ? obj.title : undefined,
      topicsSummary: typeof obj.topicsSummary === 'string' ? obj.topicsSummary : undefined,
      passages,
      sections,
      questions,
    },
  };
}

export function getReadingPackageEntrySync(testId: TestId): CachedEntry | null {
  return packageCache.get(testId) ?? null;
}

export function getReadingPackageSync(testId: TestId): ReadingTestPackage | null {
  return getReadingPackageEntrySync(testId)?.pkg ?? null;
}

export function hasReadingPackage(testId: TestId): boolean {
  return getReadingPackageSync(testId) !== null;
}

export function getPassagesFromPackage(testId: TestId): TypedPassage[] {
  return getReadingPackageSync(testId)?.passages ?? [];
}

export function getReadingSectionsFromPackage(testId: TestId): StructuredPart[] {
  return getReadingPackageSync(testId)?.sections ?? [];
}

export function getReadingMetaFromPackage(testId: TestId): QuestionMeta[] {
  const pkg = getReadingPackageSync(testId);
  if (!pkg) return [];
  return pkg.questions.map((q) => ({
    number: q.number,
    module: 'reading' as const,
    part: q.part,
    sectionLabel: q.sectionLabel,
    type: q.type,
    prompt: q.prompt,
    acceptedAnswers: q.acceptedAnswers,
    displayAnswer: q.displayAnswer,
    explanation: q.explanation,
    pairGroup: q.pairGroup,
  }));
}

export async function loadStaticReadingPackage(testId: TestId): Promise<ReadingTestPackage | null> {
  const current = getReadingPackageEntrySync(testId);
  if (current) return current.pkg;
  if (staticAttempted.has(testId)) return null;

  const existingPromise = pendingFetches.get(testId);
  if (existingPromise) return existingPromise;

  const promise = (async () => {
    try {
      const res = await fetch(getReadingStaticJsonUrl(testId));
      staticAttempted.add(testId);
      if (!res.ok) return null;
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('json')) return null;
      const raw = (await res.json()) as unknown;
      const validated = validateReadingPackage(raw);
      if (!validated.ok) return null;
      if (!getReadingPackageEntrySync(testId)) {
        packageCache.set(testId, { source: 'static', pkg: validated.data });
        notifyPackageChanged(testId);
      }
      return validated.data;
    } catch {
      staticAttempted.add(testId);
      return null;
    } finally {
      pendingFetches.delete(testId);
    }
  })();

  pendingFetches.set(testId, promise);
  return promise;
}

export async function preloadReadingPackages(testIds: TestId[]): Promise<void> {
  let targetIds = testIds;
  try {
    const res = await fetch('/api/reading/available');
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('json')) {
      const data = (await res.json()) as { available?: unknown };
      if (Array.isArray(data.available)) {
        const availableSet = new Set(
          data.available.filter((item): item is string => typeof item === 'string')
        );
        targetIds = testIds.filter((id) => availableSet.has(id));
      }
    }
  } catch {
    return;
  }
  if (targetIds.length === 0) return;
  await Promise.all(targetIds.map((id) => loadStaticReadingPackage(id)));
}
