import { QuestionMeta } from '../../types/exam';
import { StructuredTestContent } from '../../types/structuredExam';
import { TEST1_LISTENING_META } from './test1Listening';
import { TEST1_READING_META, TEST1_WRITING_TASKS } from './test1Reading';
import { LISTENING_META as TEST2_LISTENING_META } from './test2Listening';
import { READING_META as TEST2_READING_META } from './test2Reading';
import { TEST3_CONTENT, TEST3_LISTENING_META, TEST3_READING_META } from './test3';
import { TEST4_CONTENT, TEST4_LISTENING_META, TEST4_READING_META } from './test4';

type Ielts15TestId = 'test1' | 'test2' | 'test3' | 'test4';
type Ielts15ExtraTestId = 'test3' | 'test4';

export const IELTS15_LISTENING_META: Record<Ielts15TestId, QuestionMeta[]> = {
  test1: TEST1_LISTENING_META,
  test2: TEST2_LISTENING_META,
  test3: TEST3_LISTENING_META,
  test4: TEST4_LISTENING_META,
};

export const IELTS15_READING_META: Record<Ielts15TestId, QuestionMeta[]> = {
  test1: TEST1_READING_META,
  test2: TEST2_READING_META,
  test3: TEST3_READING_META,
  test4: TEST4_READING_META,
};

export { TEST1_WRITING_TASKS };

export const IELTS15_EXTRA_CONTENT: Record<Ielts15ExtraTestId, StructuredTestContent> = {
  test3: TEST3_CONTENT,
  test4: TEST4_CONTENT,
};

export function isIelts15TestId(testId: string): testId is Ielts15TestId {
  return testId === 'test1' || testId === 'test2' || testId === 'test3' || testId === 'test4';
}

export function isIelts15ExtraTestId(testId: string): testId is Ielts15ExtraTestId {
  return testId === 'test3' || testId === 'test4';
}
