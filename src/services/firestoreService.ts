import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  AnswerMap,
  ExamAttempt,
  ExamMode,
  ExamScope,
  HighlightRange,
  TestDraft,
  TestId,
  UserProfile,
} from '../types/exam';
import { gradeModule } from '../utils/scoring';
import { getListeningMeta, getReadingMeta } from '../data/testCatalog';

export const ALL_TEST_IDS: TestId[] = [
  'test1',
  'test2',
  'test3',
  'test4',
  'c16t1',
  'c16t2',
  'c16t3',
  'c16t4',
  'c14t1',
  'c14t2',
  'c14t3',
  'c14t4',
  'c17t1',
  'c17t2',
  'c17t3',
  'c17t4',
];

function isTestId(val: unknown): val is TestId {
  return typeof val === 'string' && (ALL_TEST_IDS as string[]).includes(val);
}

export function createEmptyDraft(): TestDraft {
  return {
    listeningAnswers: {},
    listeningFlags: {},
    readingAnswers: {},
    readingFlags: {},
    readingNotes: '',
    readingHighlights: [],
    writingTask1: '',
    writingTask2: '',
  };
}

function parseAnswerMap(raw: unknown): AnswerMap {
  if (!raw || typeof raw !== 'object') return {};
  const result: AnswerMap = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const num = Number(k);
    if (Number.isInteger(num) && num >= 1 && num <= 40 && typeof v === 'string' && v.length > 0) {
      result[num] = v.slice(0, 120);
    }
  }
  return result;
}

function parseFlagMap(raw: unknown): Record<number, boolean> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<number, boolean> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const num = Number(k);
    if (Number.isInteger(num) && num >= 1 && num <= 40 && v === true) {
      result[num] = true;
    }
  }
  return result;
}

function serializeAnswerMap(map: AnswerMap): Record<string, string> {
  const result: Record<string, string> = {};
  let count = 0;
  for (const [k, v] of Object.entries(map)) {
    if (count >= 45) break;
    const num = Number(k);
    if (Number.isInteger(num) && num >= 1 && num <= 40 && typeof v === 'string' && v.length > 0) {
      result[String(num)] = v.slice(0, 120);
      count++;
    }
  }
  return result;
}

function serializeFlagMap(map: Record<number, boolean>): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  let count = 0;
  for (const [k, v] of Object.entries(map)) {
    if (count >= 45) break;
    const num = Number(k);
    if (Number.isInteger(num) && num >= 1 && num <= 40 && v === true) {
      result[String(num)] = true;
      count++;
    }
  }
  return result;
}

function parseHighlights(raw: unknown): HighlightRange[] {
  if (!Array.isArray(raw)) return [];
  const result: HighlightRange[] = [];
  for (const item of raw) {
    if (result.length >= 200) break;
    if (!item || typeof item !== 'object') continue;
    const h = item as Record<string, unknown>;
    if (
      typeof h.id === 'string' &&
      typeof h.passageId === 'string' &&
      typeof h.blockId === 'string' &&
      typeof h.text === 'string' &&
      typeof h.start === 'number' &&
      typeof h.end === 'number' &&
      h.start >= 0 &&
      h.end >= h.start
    ) {
      result.push({
        id: h.id.slice(0, 80),
        passageId: h.passageId.slice(0, 64),
        blockId: h.blockId.slice(0, 64),
        start: Math.floor(h.start),
        end: Math.floor(h.end),
        text: h.text.slice(0, 1000),
      });
    }
  }
  return result;
}

function serializeHighlights(list?: HighlightRange[]): HighlightRange[] {
  if (!Array.isArray(list)) return [];
  return list
    .filter(
      (h) =>
        h &&
        typeof h.id === 'string' &&
        typeof h.passageId === 'string' &&
        typeof h.blockId === 'string' &&
        typeof h.text === 'string' &&
        typeof h.start === 'number' &&
        typeof h.end === 'number' &&
        h.start >= 0 &&
        h.end >= h.start
    )
    .slice(0, 200)
    .map((h) => ({
      id: h.id.slice(0, 80),
      passageId: h.passageId.slice(0, 64),
      blockId: h.blockId.slice(0, 64),
      start: Math.floor(h.start),
      end: Math.floor(h.end),
      text: h.text.slice(0, 1000),
    }));
}

export async function loadOrCreateUserProfile(
  uid: string,
  displayName: string,
  email?: string | null
): Promise<UserProfile> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid: String(data.uid ?? uid),
        displayName: String(data.displayName ?? displayName ?? 'IELTS Student'),
        email: typeof data.email === 'string' ? data.email : undefined,
        targetBand: typeof data.targetBand === 'number' ? data.targetBand : 7.0,
        examDate: typeof data.examDate === 'string' ? data.examDate : undefined,
        emailRemindersOptIn: data.emailRemindersOptIn === true,
      };
    }

    const safeName = (displayName || 'IELTS Student').slice(0, 120);
    const payload: Record<string, unknown> = {
      uid,
      displayName: safeName,
      targetBand: 7.0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (email) {
      payload.email = email.slice(0, 200);
    }

    await setDoc(ref, payload);
    return {
      uid,
      displayName: safeName,
      email: email ?? undefined,
      targetBand: 7.0,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserPreferences(
  uid: string,
  updates: { targetBand: number; examDate?: string; emailRemindersOptIn?: boolean }
): Promise<void> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const clampedBand = Math.max(4.0, Math.min(9.0, updates.targetBand));

  const payload: Record<string, unknown> = {
    targetBand: clampedBand,
    updatedAt: serverTimestamp(),
  };
  if (typeof updates.examDate === 'string') {
    payload.examDate = updates.examDate.slice(0, 32);
  }
  if (typeof updates.emailRemindersOptIn === 'boolean') {
    payload.emailRemindersOptIn = updates.emailRemindersOptIn;
  }

  try {
    await updateDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchUserAttempts(uid: string): Promise<ExamAttempt[]> {
  const path = `users/${uid}/attempts`;
  try {
    const q = query(
      collection(db, 'users', uid, 'attempts'),
      where('ownerId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    const attempts = snap.docs.map((d) => {
      const data = d.data();
      const testId: TestId = isTestId(data.testId) ? data.testId : 'test2';
      const scope: ExamScope = ['full', 'listening', 'reading', 'writing'].includes(data.scope)
        ? data.scope
        : 'full';
      const mode: ExamMode = data.mode === 'practice' ? 'practice' : 'exam';
      const lAnswers = (data.listeningAnswers ?? undefined) as AnswerMap | undefined;
      const rAnswers = (data.readingAnswers ?? undefined) as AnswerMap | undefined;
      const rHighlights = parseHighlights(data.readingHighlights);

      const attempt: ExamAttempt = {
        id: String(data.id ?? d.id),
        testId,
        dateIso: String(data.dateIso ?? new Date().toISOString()),
        mode,
        scope,
        overallBand: typeof data.overallBand === 'number' ? data.overallBand : 0,
        listeningAnswers: lAnswers,
        readingAnswers: rAnswers,
        readingHighlights: rHighlights.length > 0 ? rHighlights : undefined,
        writingTask1: typeof data.writingTask1 === 'string' ? data.writingTask1 : undefined,
        writingTask2: typeof data.writingTask2 === 'string' ? data.writingTask2 : undefined,
        synced: true,
      };

      if (typeof data.listeningRaw === 'number' && typeof data.listeningBand === 'number') {
        attempt.listening = gradeModule(
          'listening',
          getListeningMeta(testId),
          lAnswers ?? {},
          {},
          typeof data.listeningTimeSec === 'number' ? data.listeningTimeSec : 0
        );
        attempt.listening.rawScore = data.listeningRaw;
        attempt.listening.bandScore = data.listeningBand;
      }

      if (typeof data.readingRaw === 'number' && typeof data.readingBand === 'number') {
        attempt.reading = gradeModule(
          'reading',
          getReadingMeta(testId),
          rAnswers ?? {},
          {},
          typeof data.readingTimeSec === 'number' ? data.readingTimeSec : 0
        );
        attempt.reading.rawScore = data.readingRaw;
        attempt.reading.bandScore = data.readingBand;
      }

      return attempt;
    });
    return attempts.sort((a, b) => b.dateIso.localeCompare(a.dateIso));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveAttemptToCloud(uid: string, attempt: ExamAttempt): Promise<void> {
  const safeId = attempt.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  const path = `users/${uid}/attempts/${safeId}`;
  const ref = doc(db, 'users', uid, 'attempts', safeId);

  const payload: Record<string, unknown> = {
    id: safeId,
    ownerId: uid,
    testId: attempt.testId,
    scope: attempt.scope,
    mode: attempt.mode,
    dateIso: attempt.dateIso.slice(0, 40),
    overallBand: Math.max(0, Math.min(9, attempt.overallBand)),
    createdAt: serverTimestamp(),
  };

  if (attempt.listening) {
    payload.listeningRaw = attempt.listening.rawScore;
    payload.listeningBand = attempt.listening.bandScore;
    payload.listeningTimeSec = attempt.listening.timeSpentSeconds;
    const compact: Record<string, string> = {};
    for (const r of attempt.listening.results) {
      if (r.userAnswer) compact[String(r.meta.number)] = String(r.userAnswer).slice(0, 120);
    }
    payload.listeningAnswers = compact;
  }

  if (attempt.reading) {
    payload.readingRaw = attempt.reading.rawScore;
    payload.readingBand = attempt.reading.bandScore;
    payload.readingTimeSec = attempt.reading.timeSpentSeconds;
    const compact: Record<string, string> = {};
    for (const r of attempt.reading.results) {
      if (r.userAnswer) compact[String(r.meta.number)] = String(r.userAnswer).slice(0, 120);
    }
    payload.readingAnswers = compact;
  }

  const savedHighlights = serializeHighlights(attempt.readingHighlights);
  if (savedHighlights.length > 0) {
    payload.readingHighlights = savedHighlights;
  }

  if (attempt.writingTask1) {
    payload.writingTask1 = attempt.writingTask1.slice(0, 15000);
  }
  if (attempt.writingTask2) {
    payload.writingTask2 = attempt.writingTask2.slice(0, 20000);
  }

  try {
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteAttemptFromCloud(uid: string, attemptId: string): Promise<void> {
  const safeId = attemptId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  const path = `users/${uid}/attempts/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'attempts', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchUserDrafts(
  uid: string,
  testIds: TestId[] = ALL_TEST_IDS
): Promise<{
  drafts: Record<TestId, TestDraft>;
  exists: Record<TestId, boolean>;
}> {
  const fetchOne = async (testId: TestId): Promise<{ draft: TestDraft; exists: boolean }> => {
    const path = `users/${uid}/drafts/${testId}`;
    try {
      const snap = await getDoc(doc(db, 'users', uid, 'drafts', testId));
      if (!snap.exists()) {
        return { draft: createEmptyDraft(), exists: false };
      }
      const data = snap.data();
      return {
        exists: true,
        draft: {
          listeningAnswers: parseAnswerMap(data.listeningAnswers),
          listeningFlags: parseFlagMap(data.listeningFlags),
          readingAnswers: parseAnswerMap(data.readingAnswers),
          readingFlags: parseFlagMap(data.readingFlags),
          readingNotes: typeof data.readingNotes === 'string' ? data.readingNotes.slice(0, 10000) : '',
          readingHighlights: parseHighlights(data.readingHighlights),
          writingTask1: typeof data.writingTask1 === 'string' ? data.writingTask1.slice(0, 15000) : '',
          writingTask2: typeof data.writingTask2 === 'string' ? data.writingTask2.slice(0, 20000) : '',
        },
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }
  };

  const results = await Promise.all(testIds.map((id) => fetchOne(id)));
  const drafts = {} as Record<TestId, TestDraft>;
  const exists = {} as Record<TestId, boolean>;
  testIds.forEach((id, idx) => {
    drafts[id] = results[idx].draft;
    exists[id] = results[idx].exists;
  });
  return { drafts, exists };
}

export async function saveDraftToCloud(
  uid: string,
  testId: TestId,
  draft: TestDraft
): Promise<void> {
  const path = `users/${uid}/drafts/${testId}`;
  const payload = {
    testId,
    ownerId: uid,
    listeningAnswers: serializeAnswerMap(draft.listeningAnswers),
    listeningFlags: serializeFlagMap(draft.listeningFlags),
    readingAnswers: serializeAnswerMap(draft.readingAnswers),
    readingFlags: serializeFlagMap(draft.readingFlags),
    readingNotes: (draft.readingNotes ?? '').slice(0, 10000),
    readingHighlights: serializeHighlights(draft.readingHighlights),
    writingTask1: draft.writingTask1.slice(0, 15000),
    writingTask2: draft.writingTask2.slice(0, 20000),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'users', uid, 'drafts', testId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteDraftFromCloud(uid: string, testId: TestId): Promise<void> {
  const path = `users/${uid}/drafts/${testId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'drafts', testId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

