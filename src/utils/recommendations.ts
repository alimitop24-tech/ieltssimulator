import { TEST_CATALOG } from '../data/testCatalog';
import { ExamAttempt, TestCatalogItem, TestId } from '../types/exam';
import { computeTypeBreakdown } from './scoring';

export function getCompletedUniqueTestIds(attempts: ExamAttempt[]): Set<TestId> {
  return new Set(attempts.map((a) => a.testId));
}

export function getRecommendedNextTest(
  attempts: ExamAttempt[],
  unlockedTestIds: Set<TestId>
): TestCatalogItem | null {
  const attempted = getCompletedUniqueTestIds(attempts);

  // 1. Prefer an unattempted locked test (highest conversion value for new users)
  const firstLockedUnattempted = TEST_CATALOG.find(
    (t) => !unlockedTestIds.has(t.id) && !attempted.has(t.id)
  );
  if (firstLockedUnattempted) return firstLockedUnattempted;

  // 2. Next prefer any unattempted unlocked test
  const firstUnlockedUnattempted = TEST_CATALOG.find((t) => !attempted.has(t.id));
  if (firstUnlockedUnattempted) return firstUnlockedUnattempted;

  // 3. Fallback: first locked test if somehow every test was attempted
  return TEST_CATALOG.find((t) => !unlockedTestIds.has(t.id)) ?? null;
}

interface WeakestAreaInsight {
  module: 'Listening' | 'Reading';
  type: string;
  correct: number;
  total: number;
  accuracy: number;
}

export function getWeakestQuestionType(attempt: ExamAttempt): WeakestAreaInsight | null {
  const candidates: WeakestAreaInsight[] = [];

  if (attempt.listening) {
    for (const row of computeTypeBreakdown(attempt.listening.results)) {
      if (row.total >= 2 && row.accuracy < 100) {
        candidates.push({ module: 'Listening', ...row });
      }
    }
  }

  if (attempt.reading) {
    for (const row of computeTypeBreakdown(attempt.reading.results)) {
      if (row.total >= 2 && row.accuracy < 100) {
        candidates.push({ module: 'Reading', ...row });
      }
    }
  }

  if (candidates.length === 0) return null;
  candidates.sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);
  return candidates[0];
}

export function getTargetBandGap(currentBand: number, targetBand: number): number {
  const diff = Math.round((targetBand - currentBand) * 10) / 10;
  return diff > 0 ? diff : 0;
}
