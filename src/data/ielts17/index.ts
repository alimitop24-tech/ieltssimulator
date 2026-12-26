import { QuestionMeta } from '../../types/exam';
import { StructuredTestContent } from '../../types/structuredExam';
import { C17T1_CONTENT, C17T1_LISTENING_META, C17T1_READING_META } from './test1';
import { C17T2_CONTENT, C17T2_LISTENING_META, C17T2_READING_META } from './test2';
import { C17T3_CONTENT, C17T3_LISTENING_META, C17T3_READING_META } from './test3';
import { C17T4_CONTENT, C17T4_LISTENING_META, C17T4_READING_META } from './test4';

type Ielts17TestId = 'c17t1' | 'c17t2' | 'c17t3' | 'c17t4';

export const IELTS17_LISTENING_META: Record<Ielts17TestId, QuestionMeta[]> = {
  c17t1: C17T1_LISTENING_META,
  c17t2: C17T2_LISTENING_META,
  c17t3: C17T3_LISTENING_META,
  c17t4: C17T4_LISTENING_META,
};

export const IELTS17_READING_META: Record<Ielts17TestId, QuestionMeta[]> = {
  c17t1: C17T1_READING_META,
  c17t2: C17T2_READING_META,
  c17t3: C17T3_READING_META,
  c17t4: C17T4_READING_META,
};

export const IELTS17_CONTENT: Record<Ielts17TestId, StructuredTestContent> = {
  c17t1: C17T1_CONTENT,
  c17t2: C17T2_CONTENT,
  c17t3: C17T3_CONTENT,
  c17t4: C17T4_CONTENT,
};

export function isIelts17TestId(testId: string): testId is Ielts17TestId {
  return testId === 'c17t1' || testId === 'c17t2' || testId === 'c17t3' || testId === 'c17t4';
}
