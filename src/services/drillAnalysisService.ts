import type { User } from 'firebase/auth';
import type { SaveVocabularyPayload, TestId } from '../types/exam';
import { SPELLING_MISTAKE_TAG } from './vocabularyService';

export interface DrillMistakeInput {
  number: number;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  isUnanswered: boolean;
}

export interface DrillQuestionAnalysis {
  number: number;
  category: string;
  reason: string;
  tip: string;
}

export interface DrillMistakeAnalysis {
  source: 'ai' | 'local';
  summary: string;
  primaryPattern: string;
  actionSteps: string[];
  questionFeedback: DrillQuestionAnalysis[];
  noteSnippet: string;
}

export interface AnalyzeDrillMistakesPayload {
  module: 'listening' | 'reading';
  part: number;
  questionType: string;
  sectionLabel: string;
  testTitle: string;
  rawScore: number;
  totalQuestions: number;
  planDayNumber?: number;
  mistakes: DrillMistakeInput[];
}

export class DrillAnalysisError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'DrillAnalysisError';
    this.status = status;
    this.code = code;
  }
}

export async function analyzeDrillMistakes(
  user: User,
  payload: AnalyzeDrillMistakesPayload
): Promise<DrillMistakeAnalysis> {
  const token = await user.getIdToken();
  const res = await fetch('/api/drills/analyze-mistakes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as Partial<DrillMistakeAnalysis> & {
    error?: string;
    code?: string;
  };

  if (!res.ok) {
    throw new DrillAnalysisError(
      data.error || 'Unable to analyze mistakes right now. Please try again.',
      res.status,
      data.code
    );
  }

  if (!data.summary || typeof data.summary !== 'string') {
    throw new DrillAnalysisError('AI returned an incomplete analysis. Please try again.', 502);
  }

  return {
    source: 'ai',
    summary: data.summary,
    primaryPattern:
      typeof data.primaryPattern === 'string' && data.primaryPattern.trim()
        ? data.primaryPattern
        : 'Review Needed',
    actionSteps: Array.isArray(data.actionSteps) ? data.actionSteps : [],
    questionFeedback: Array.isArray(data.questionFeedback) ? data.questionFeedback : [],
    noteSnippet: typeof data.noteSnippet === 'string' ? data.noteSnippet : '',
  };
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function normalizeLite(raw: string): string {
  return raw.toLowerCase().trim().replace(/\s+/g, ' ');
}

function extractPrimaryAnswer(displayAnswer: string): string {
  return normalizeLite(displayAnswer.split('/')[0] ?? displayAnswer);
}

/**
 * Explicitly non-AI deterministic comparison helper (used only when the learner
 * chooses "Run Local Check (No AI)" after an API error or while signed out).
 */
export function runLocalMistakeCheck(
  payload: AnalyzeDrillMistakesPayload
): DrillMistakeAnalysis {
  const counts = new Map<string, number>();
  const bump = (cat: string) => counts.set(cat, (counts.get(cat) ?? 0) + 1);

  const questionFeedback: DrillQuestionAnalysis[] = payload.mistakes.map((m) => {
    const userNorm = normalizeLite(m.userAnswer);
    const correctVariants = m.correctAnswer
      .split('/')
      .map((s) => normalizeLite(s))
      .filter((s) => s.length > 0);
    const primary = correctVariants[0] ?? extractPrimaryAnswer(m.correctAnswer);

    if (m.isUnanswered || !userNorm) {
      bump('Unanswered');
      return {
        number: m.number,
        category: 'Unanswered',
        reason: `No answer was entered. The expected key is "${m.correctAnswer}".`,
        tip: 'Always enter your best guess before moving on — there is no negative marking in IELTS.',
      };
    }

    if (
      (userNorm + 's' === primary ||
        primary + 's' === userNorm ||
        userNorm + 'es' === primary ||
        primary + 'es' === userNorm) &&
      userNorm !== primary
    ) {
      bump('Singular / Plural');
      return {
        number: m.number,
        category: 'Singular / Plural',
        reason: `You wrote "${m.userAnswer.trim()}", while the key expects "${m.correctAnswer}" (number agreement mismatch).`,
        tip: 'Check the grammar around the blank (a/an/is/are) and listen carefully for final "-s" sounds.',
      };
    }

    if (
      primary.length >= 4 &&
      userNorm.length >= 3 &&
      correctVariants.some((variant) => levenshtein(userNorm, variant) <= 2)
    ) {
      bump('Spelling');
      return {
        number: m.number,
        category: 'Spelling',
        reason: `Your answer "${m.userAnswer.trim()}" is very close to "${m.correctAnswer}" with a minor spelling mismatch.`,
        tip: 'Double-check exact spelling during review — even one wrong letter loses the mark in IELTS.',
      };
    }

    const userWords = userNorm.split(' ');
    const primaryWords = primary.split(' ');
    if (
      userWords.length > primaryWords.length &&
      correctVariants.some((v) => userNorm.includes(v))
    ) {
      bump('Extra Word');
      return {
        number: m.number,
        category: 'Extra Word',
        reason: `Your answer "${m.userAnswer.trim()}" includes the right key ("${m.correctAnswer}") plus extra words.`,
        tip: 'Check the word limit and omit words already printed beside the blank.',
      };
    }

    if (/^[a-i]$/.test(userNorm) && /^[a-i]$/.test(primary)) {
      bump('Option / Distractor');
      return {
        number: m.number,
        category: 'Option / Distractor',
        reason: `Selected "${m.userAnswer.trim().toUpperCase()}" instead of "${m.correctAnswer}".`,
        tip: 'Watch for speakers changing their mind or describing nearby map locations before confirming.',
      };
    }

    if (/\d/.test(primary) && /\d/.test(userNorm)) {
      bump('Number / Date');
      return {
        number: m.number,
        category: 'Number / Date',
        reason: `You entered "${m.userAnswer.trim()}" instead of "${m.correctAnswer}".`,
        tip: 'Practice copying phone numbers, prices, and dates cleanly without dropping or swapping digits.',
      };
    }

    bump('Answer Mismatch');
    return {
      number: m.number,
      category: 'Answer Mismatch',
      reason: `You wrote "${m.userAnswer.trim()}", whereas the expected answer is "${m.correctAnswer}".`,
      tip: 'Compare the keyword in the question against the explanation below to spot the paraphrase or distractor.',
    };
  });

  const sortedPatterns = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  const primaryPattern = sortedPatterns[0]?.[0] ?? 'Review Needed';
  const missedCount = payload.mistakes.length;

  const actionSteps: string[] = [];
  if (counts.has('Spelling')) {
    actionSteps.push('Keep a personal list of misspelled words and test them once before your next drill.');
  }
  if (counts.has('Singular / Plural')) {
    actionSteps.push('Check surrounding verbs and articles (a/an/is/are) to confirm singular vs. plural before finalizing.');
  }
  if (counts.has('Unanswered')) {
    actionSteps.push('Fill every blank with a quick educated guess before the timer runs out.');
  }
  if (counts.has('Extra Word')) {
    actionSteps.push('Trim repeated words that already appear next to the blank and follow the word limit strictly.');
  }
  if (counts.has('Option / Distractor')) {
    actionSteps.push('Underline option keywords before audio starts and wait until the speaker finishes switching ideas.');
  }
  if (counts.has('Number / Date')) {
    actionSteps.push('Re-check digits, units, and dates right after writing them down.');
  }
  if (counts.has('Answer Mismatch')) {
    actionSteps.push('Review each reference explanation below to note how the correct answer was paraphrased.');
  }
  while (actionSteps.length < 3) {
    if (!actionSteps.some((s) => s.includes('Retry'))) {
      actionSteps.push('Use "Retry Missed" on the wrong questions immediately while the audio is fresh.');
    } else if (!actionSteps.some((s) => s.includes('notes'))) {
      actionSteps.push('Save this summary to your plan notes so you can verify progress on Day 6 and Day 10.');
    } else {
      break;
    }
  }

  const summary = `Local answer check categorized ${missedCount} missed ${
    missedCount === 1 ? 'question' : 'questions'
  } (${payload.rawScore}/${payload.totalQuestions}) on ${payload.questionType}. Most frequent issue: ${primaryPattern}.`;

  const dayPrefix = payload.planDayNumber ? `Day ${payload.planDayNumber} ` : '';
  const noteSnippet = `${dayPrefix}${payload.questionType} (${payload.rawScore}/${payload.totalQuestions}) — Main issue: ${primaryPattern}. Fix: ${actionSteps[0] ?? 'Review reference explanations.'}`.slice(
    0,
    320
  );

  return {
    source: 'local',
    summary,
    primaryPattern,
    actionSteps: actionSteps.slice(0, 3),
    questionFeedback,
    noteSnippet,
  };
}

export function formatDrillMistakeNoteLine(params: {
  shortTitle: string;
  part: number;
  questionType: string;
  rawScore: number;
  totalQuestions: number;
  mistakes: Array<{
    number: number;
    userAnswer: string;
    correctAnswer: string;
    isUnanswered: boolean;
    category?: string;
  }>;
}): string {
  const { shortTitle, part, questionType, rawScore, totalQuestions, mistakes } = params;
  if (mistakes.length === 0) return '';

  const parts = mistakes.slice(0, 5).map((m) => {
    const userText = m.isUnanswered || !m.userAnswer.trim() ? '—' : `"${m.userAnswer.trim().slice(0, 18)}"`;
    const keyText = `"${m.correctAnswer.trim().slice(0, 20)}"`;
    const tag = m.category ? ` (${m.category})` : '';
    return `Q${m.number}: ${userText}→${keyText}${tag}`;
  });
  const extra = mistakes.length > 5 ? ` (+${mistakes.length - 5} more)` : '';
  const compactType = questionType.replace(' Completion', '').replace(' Information', '');
  const line = `[${shortTitle} · P${part} ${compactType} · ${rawScore}/${totalQuestions}] ${parts.join('; ')}${extra}`;
  return line.slice(0, 300);
}

export function formatListeningMockMistakeNote(params: {
  shortTitle: string;
  rawScore: number;
  totalQuestions: number;
  results: Array<{
    meta: { number: number; part: number; displayAnswer: string };
    userAnswer: string;
    isCorrect: boolean;
    isUnanswered: boolean;
  }>;
}): string {
  const missed = params.results.filter((r) => !r.isCorrect);
  if (missed.length === 0) return '';

  const byPart = new Map<number, typeof missed>();
  for (const r of missed) {
    const list = byPart.get(r.meta.part) ?? [];
    list.push(r);
    byPart.set(r.meta.part, list);
  }

  const partSummaries = Array.from(byPart.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([part, items]) => {
      const sample = items.slice(0, 3).map((r) => {
        const u = r.isUnanswered || !r.userAnswer.trim() ? '—' : `"${r.userAnswer.trim().slice(0, 14)}"`;
        return `Q${r.meta.number}(${u}→"${r.meta.displayAnswer.trim().slice(0, 16)}")`;
      });
      const more = items.length > 3 ? ` +${items.length - 3}` : '';
      return `P${part}: ${sample.join(', ')}${more}`;
    });

  return `[${params.shortTitle} Mock · ${params.rawScore}/${params.totalQuestions}] ${partSummaries.join(' | ')}`.slice(
    0,
    380
  );
}

export function appendNoteLineWithinLimit(
  existingRaw: string,
  newLineRaw: string,
  maxLen = 1200
): string {
  const cleanLine = newLineRaw.trim().replace(/^•\s*/, '');
  if (!cleanLine) return existingRaw.slice(0, maxLen);

  const bullet = `• ${cleanLine}`;
  const existingLines = existingRaw
    .split('\n')
    .map((l) => l.trimEnd())
    .filter((l) => l.trim().length > 0);

  if (existingLines.some((l) => l.trim() === bullet)) {
    return existingLines.join('\n').slice(0, maxLen);
  }

  const nextLines = [...existingLines, bullet];
  let joined = nextLines.join('\n');
  while (joined.length > maxLen && nextLines.length > 1) {
    nextLines.shift();
    joined = nextLines.join('\n');
  }
  return joined.slice(0, maxLen);
}

export interface SpellingMistakeEntry {
  number: number;
  part: number;
  module: 'listening' | 'reading';
  userSpelling: string;
  correctWord: string;
  prompt: string;
}

const NON_SPELLING_KEYWORDS = new Set([
  'true',
  'false',
  'not given',
  'yes',
  'no',
  'ng',
  't',
  'f',
  'y',
  'n',
]);

function isSingularPluralSlip(a: string, b: string): boolean {
  return (
    a !== b &&
    (a + 's' === b || b + 's' === a || a + 'es' === b || b + 'es' === a)
  );
}

export function extractSpellingMistakes(
  results: Array<{
    meta: {
      number: number;
      part: number;
      prompt: string;
      displayAnswer: string;
      acceptedAnswers?: string[];
    };
    userAnswer: string;
    isCorrect: boolean;
    isUnanswered: boolean;
  }>,
  module: 'listening' | 'reading'
): SpellingMistakeEntry[] {
  const seen = new Set<string>();
  const found: SpellingMistakeEntry[] = [];

  for (const r of results) {
    if (r.isCorrect || r.isUnanswered) continue;
    const rawUser = r.userAnswer.replace(/\s+/g, ' ').trim();
    const userNorm = normalizeLite(rawUser);
    if (!rawUser || userNorm.length < 3 || /\d/.test(userNorm)) continue;
    if (/^[a-i](\s*,\s*[a-i])*$/.test(userNorm)) continue;
    if (/^[ivx]{1,5}$/.test(userNorm)) continue;
    if (NON_SPELLING_KEYWORDS.has(userNorm)) continue;

    const displayParts = r.meta.displayAnswer
      .split('/')
      .map((s) => s.replace(/\s+/g, ' ').trim())
      .filter((s) => s.length > 0);
    const displayMap = new Map<string, string>();
    for (const part of displayParts) {
      displayMap.set(normalizeLite(part), part);
    }

    const candidates = new Set<string>();
    for (const acc of r.meta.acceptedAnswers ?? []) {
      const norm = normalizeLite(acc);
      if (norm) candidates.add(norm);
    }
    for (const part of displayParts) {
      const norm = normalizeLite(part);
      if (norm) candidates.add(norm);
    }

    let bestVariant: string | null = null;
    let bestDist = Infinity;

    for (const variant of candidates) {
      if (variant.length < 4) continue;
      if (/\d/.test(variant) || !/[a-z]/.test(variant)) continue;
      if (/^[a-i](\s*,\s*[a-i])*$/.test(variant)) continue;
      if (/^[ivx]{1,5}$/.test(variant)) continue;
      if (NON_SPELLING_KEYWORDS.has(variant)) continue;
      if (variant === userNorm) continue;
      if (isSingularPluralSlip(userNorm, variant)) continue;

      const dist = levenshtein(userNorm, variant);
      const maxDist = variant.length <= 5 ? 1 : variant.length <= 10 ? 2 : 3;
      if (dist >= 1 && dist <= maxDist && dist < bestDist) {
        bestDist = dist;
        bestVariant = variant;
      }
    }

    if (!bestVariant) continue;
    const correctWord = (displayMap.get(bestVariant) ?? bestVariant).slice(0, 120);
    const key = normalizeLite(correctWord);
    if (!key || seen.has(key)) continue;
    seen.add(key);

    found.push({
      number: r.meta.number,
      part: r.meta.part,
      module,
      userSpelling: rawUser.slice(0, 120),
      correctWord,
      prompt: r.meta.prompt.replace(/\s+/g, ' ').trim().slice(0, 500),
    });
  }

  return found;
}

export function buildSpellingVocabularyPayload(
  entry: SpellingMistakeEntry,
  testId?: TestId
): SaveVocabularyPayload {
  const modLabel = entry.module === 'reading' ? 'Reading' : 'Listening';
  const secPrefix = entry.module === 'reading' ? 'S' : 'P';
  return {
    word: entry.correctWord.slice(0, 120),
    meaning: `Misspelled: "${entry.userSpelling}" · ${modLabel} ${secPrefix}${entry.part} Q${entry.number}`.slice(
      0,
      600
    ),
    context: entry.prompt.slice(0, 500),
    testId,
    passageTitle: `${SPELLING_MISTAKE_TAG} · ${modLabel}`.slice(0, 160),
  };
}
