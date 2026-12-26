import { QuestionMeta } from '../../types/exam';
import { StructuredTestContent } from '../../types/structuredExam';
import { C16T1_CONTENT, C16T1_LISTENING_META, C16T1_READING_META } from './test1';
import { C16T2_CONTENT, C16T2_LISTENING_META, C16T2_READING_META } from './test2';
import { C16T3_CONTENT, C16T3_LISTENING_META, C16T3_READING_META } from './test3';
import { C16T4_CONTENT, C16T4_LISTENING_META, C16T4_READING_META } from './test4';

type Ielts16TestId = 'c16t1' | 'c16t2' | 'c16t3' | 'c16t4';

export const IELTS16_LISTENING_META: Record<Ielts16TestId, QuestionMeta[]> = {
  c16t1: C16T1_LISTENING_META,
  c16t2: C16T2_LISTENING_META,
  c16t3: C16T3_LISTENING_META,
  c16t4: C16T4_LISTENING_META,
};

export const IELTS16_READING_META: Record<Ielts16TestId, QuestionMeta[]> = {
  c16t1: C16T1_READING_META,
  c16t2: C16T2_READING_META,
  c16t3: C16T3_READING_META,
  c16t4: C16T4_READING_META,
};

export const IELTS16_CONTENT: Record<Ielts16TestId, StructuredTestContent> = {
  c16t1: C16T1_CONTENT,
  c16t2: C16T2_CONTENT,
  c16t3: C16T3_CONTENT,
  c16t4: C16T4_CONTENT,
};

export function isIelts16TestId(testId: string): testId is Ielts16TestId {
  return testId === 'c16t1' || testId === 'c16t2' || testId === 'c16t3' || testId === 'c16t4';
}
