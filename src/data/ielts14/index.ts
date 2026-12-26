import { QuestionMeta } from '../../types/exam';
import { StructuredTestContent } from '../../types/structuredExam';
import { C14T1_CONTENT, C14T1_LISTENING_META, C14T1_READING_META } from './test1';
import { C14T2_CONTENT, C14T2_LISTENING_META, C14T2_READING_META } from './test2';
import { C14T3_CONTENT, C14T3_LISTENING_META, C14T3_READING_META } from './test3';
import { C14T4_CONTENT, C14T4_LISTENING_META, C14T4_READING_META } from './test4';

type Ielts14TestId = 'c14t1' | 'c14t2' | 'c14t3' | 'c14t4';

export const IELTS14_LISTENING_META: Record<Ielts14TestId, QuestionMeta[]> = {
  c14t1: C14T1_LISTENING_META,
  c14t2: C14T2_LISTENING_META,
  c14t3: C14T3_LISTENING_META,
  c14t4: C14T4_LISTENING_META,
};

export const IELTS14_READING_META: Record<Ielts14TestId, QuestionMeta[]> = {
  c14t1: C14T1_READING_META,
  c14t2: C14T2_READING_META,
  c14t3: C14T3_READING_META,
  c14t4: C14T4_READING_META,
};

export const IELTS14_CONTENT: Record<Ielts14TestId, StructuredTestContent> = {
  c14t1: C14T1_CONTENT,
  c14t2: C14T2_CONTENT,
  c14t3: C14T3_CONTENT,
  c14t4: C14T4_CONTENT,
};

export function isIelts14TestId(testId: string): testId is Ielts14TestId {
  return testId === 'c14t1' || testId === 'c14t2' || testId === 'c14t3' || testId === 'c14t4';
}
