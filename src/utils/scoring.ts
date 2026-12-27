import {
  AnswerMap,
  GradedQuestionResult,
  ModuleResult,
  QuestionMeta,
  QuestionTypeCategory,
} from '../types/exam';

/**
 * Official IELTS Listening Raw Score (0–40) -> Band Score conversion table
 */
export function getListeningBand(raw: number): number {
  if (raw >= 39) return 9.0;
  if (raw >= 37) return 8.5;
  if (raw >= 35) return 8.0;
  if (raw >= 32) return 7.5;
  if (raw >= 30) return 7.0;
  if (raw >= 26) return 6.5;
  if (raw >= 23) return 6.0;
  if (raw >= 18) return 5.5;
  if (raw >= 16) return 5.0;
  if (raw >= 13) return 4.5;
  if (raw >= 10) return 4.0;
  if (raw >= 8) return 3.5;
  if (raw >= 6) return 3.0;
  if (raw >= 4) return 2.5;
  if (raw >= 2) return 2.0;
  if (raw >= 1) return 1.0;
  return 0.0;
}

/**
 * Official IELTS General Training Reading Raw Score (0–40) -> Band Score conversion table
 */
export function getGeneralReadingBand(raw: number): number {
  if (raw >= 40) return 9.0;
  if (raw >= 39) return 8.5;
  if (raw >= 37) return 8.0;
  if (raw >= 36) return 7.5;
  if (raw >= 34) return 7.0;
  if (raw >= 32) return 6.5;
  if (raw >= 30) return 6.0;
  if (raw >= 27) return 5.5;
  if (raw >= 23) return 5.0;
  if (raw >= 19) return 4.5;
  if (raw >= 15) return 4.0;
  if (raw >= 12) return 3.5;
  if (raw >= 9) return 3.0;
  if (raw >= 6) return 2.5;
  if (raw >= 4) return 2.0;
  if (raw >= 2) return 1.5;
  if (raw >= 1) return 1.0;
  return 0.0;
}

/**
 * Standard IELTS rounding: .25 rounds up to .5, .75 rounds up to next whole band
 */
export function roundIeltsBand(value: number): number {
  const floor = Math.floor(value);
  const decimal = value - floor;
  if (decimal < 0.25) return floor;
  if (decimal < 0.75) return floor + 0.5;
  return floor + 1;
}

export function normalizeAnswer(input: string | undefined): string {
  if (!input) return '';
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.,;:!?'"()]+$/g, '')
    .replace(/^[.,;:!?'"()]+/g, '');
}

export function gradeModule(
  module: 'listening' | 'reading',
  metaList: QuestionMeta[],
  answers: AnswerMap,
  flagged: Record<number, boolean>,
  timeSpentSeconds: number
): ModuleResult {
  const results: GradedQuestionResult[] = [];
  const handledPairs = new Set<string>();

  for (const meta of metaList) {
    if (meta.pairGroup && meta.pairGroup.length === 2) {
      const [firstNum, secondNum] = meta.pairGroup;
      const pairKey = `${firstNum}-${secondNum}`;
      if (handledPairs.has(pairKey)) continue;
      handledPairs.add(pairKey);

      const pairMeta = metaList.filter((m) => meta.pairGroup?.includes(m.number));
      const allowed = new Set(meta.acceptedAnswers.map((a) => normalizeAnswer(a)));

      const usedCorrect = new Set<string>();

      for (const pm of pairMeta) {
        const rawUser = answers[pm.number] ?? '';
        const norm = normalizeAnswer(rawUser);
        const isUnanswered = norm === '';
        let isCorrect = false;
        if (!isUnanswered && allowed.has(norm) && !usedCorrect.has(norm)) {
          isCorrect = true;
          usedCorrect.add(norm);
        }
        // Prevent duplicate credit if user somehow put same answer twice
        results.push({
          meta: pm,
          userAnswer: rawUser,
          isCorrect,
          isUnanswered,
          isFlagged: Boolean(flagged[pm.number]),
        });
      }
      continue;
    }

    const rawUser = answers[meta.number] ?? '';
    const norm = normalizeAnswer(rawUser);
    const isUnanswered = norm === '';
    const isCorrect =
      !isUnanswered && meta.acceptedAnswers.some((accepted) => normalizeAnswer(accepted) === norm);

    results.push({
      meta,
      userAnswer: rawUser,
      isCorrect,
      isUnanswered,
      isFlagged: Boolean(flagged[meta.number]),
    });
  }

  results.sort((a, b) => a.meta.number - b.meta.number);

  const rawScore = results.filter((r) => r.isCorrect).length;
  const bandScore = module === 'listening' ? getListeningBand(rawScore) : getGeneralReadingBand(rawScore);

  return {
    module,
    rawScore,
    totalQuestions: metaList.length,
    bandScore,
    timeSpentSeconds,
    results,
  };
}

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface TypeBreakdownItem {
  type: QuestionTypeCategory;
  correct: number;
  total: number;
  accuracy: number;
}

export function computeTypeBreakdown(results: GradedQuestionResult[]): TypeBreakdownItem[] {
  const map = new Map<QuestionTypeCategory, { correct: number; total: number }>();
  for (const r of results) {
    const existing = map.get(r.meta.type) ?? { correct: 0, total: 0 };
    existing.total += 1;
    if (r.isCorrect) existing.correct += 1;
    map.set(r.meta.type, existing);
  }
  return Array.from(map.entries()).map(([type, counts]) => ({
    type,
    correct: counts.correct,
    total: counts.total,
    accuracy: counts.total > 0 ? Math.round((counts.correct / counts.total) * 100) : 0,
  }));
}

export function getBandDescriptor(band: number): string {
  if (band >= 8.5) return 'Very good to expert command';
  if (band >= 7.5) return 'Very good operational command';
  if (band >= 6.5) return 'Competent to good command';
  if (band >= 5.5) return 'Modest to competent command';
  if (band >= 4.5) return 'Limited to modest command';
  if (band >= 3.5) return 'Extremely limited to limited';
  return 'Beginner / intermittent user';
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

