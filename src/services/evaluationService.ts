import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  EvaluationRecord,
  EvaluationStatus,
  ExamAttempt,
  TestId,
  UserRole,
  WritingTaskScore,
} from '../types/exam';
import { countWords } from '../components/exam/WritingExam';

function roundToHalfBand(value: number): number {
  const clamped = Math.max(0, Math.min(9, value));
  return Math.round(clamped * 2) / 2;
}

export function calculateTaskBand(criteria: {
  taskResponse: number;
  coherence: number;
  lexical: number;
  grammar: number;
}): number {
  const avg = (criteria.taskResponse + criteria.coherence + criteria.lexical + criteria.grammar) / 4;
  return roundToHalfBand(avg);
}

/**
 * Official IELTS Writing weighting: Task 2 carries twice the weight of Task 1.
 */
export function calculateOverallWritingBand(task1Band: number, task2Band: number): number {
  const weighted = (task1Band + task2Band * 2) / 3;
  return roundToHalfBand(weighted);
}

function buildEvaluationIdForAttempt(attemptId: string): string {
  const clean = attemptId.replace(/[^a-zA-Z0-9_-]/g, '-');
  return `eval-${clean}`.slice(0, 128);
}

function timestampToIso(value: unknown): string | undefined {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string') {
    return value;
  }
  return undefined;
}

function parseTaskScore(raw: unknown): WritingTaskScore | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const s = raw as Record<string, unknown>;
  if (
    typeof s.taskResponse !== 'number' ||
    typeof s.coherence !== 'number' ||
    typeof s.lexical !== 'number' ||
    typeof s.grammar !== 'number' ||
    typeof s.band !== 'number'
  ) {
    return undefined;
  }
  return {
    taskResponse: s.taskResponse,
    coherence: s.coherence,
    lexical: s.lexical,
    grammar: s.grammar,
    band: s.band,
    feedback: typeof s.feedback === 'string' ? s.feedback : '',
  };
}

function parseEvaluation(docId: string, data: Record<string, unknown>): EvaluationRecord {
  const status: EvaluationStatus =
    data.status === 'claimed' || data.status === 'scored' ? data.status : 'submitted';

  return {
    id: String(data.id ?? docId),
    candidateId: String(data.candidateId ?? ''),
    candidateName: String(data.candidateName ?? 'Candidate'),
    attemptId: String(data.attemptId ?? ''),
    testId: String(data.testId ?? 'test2') as TestId,
    module: data.module === 'speaking' ? 'speaking' : 'writing',
    status,
    writingTask1: String(data.writingTask1 ?? ''),
    writingTask2: String(data.writingTask2 ?? ''),
    task1Words: typeof data.task1Words === 'number' ? data.task1Words : 0,
    task2Words: typeof data.task2Words === 'number' ? data.task2Words : 0,
    assignedExaminerId:
      typeof data.assignedExaminerId === 'string' ? data.assignedExaminerId : undefined,
    assignedExaminerName:
      typeof data.assignedExaminerName === 'string' ? data.assignedExaminerName : undefined,
    task1Score: parseTaskScore(data.task1Score),
    task2Score: parseTaskScore(data.task2Score),
    overallBand: typeof data.overallBand === 'number' ? data.overallBand : undefined,
    overallComment: typeof data.overallComment === 'string' ? data.overallComment : undefined,
    claimedAtIso: timestampToIso(data.claimedAt),
    scoredAtIso: timestampToIso(data.scoredAt),
    createdAtIso: timestampToIso(data.createdAt),
    updatedAtIso: timestampToIso(data.updatedAt),
  };
}

function sortByNewest(items: EvaluationRecord[]): EvaluationRecord[] {
  return [...items].sort((a, b) => (b.createdAtIso || '').localeCompare(a.createdAtIso || ''));
}

export async function submitWritingForEvaluation(
  user: User,
  attempt: ExamAttempt,
  candidateDisplayName?: string
): Promise<EvaluationRecord> {
  const t1 = (attempt.writingTask1 || '').trim().slice(0, 15000);
  const t2 = (attempt.writingTask2 || '').trim().slice(0, 20000);
  if (!t1 && !t2) {
    throw new Error('Please write a response for Task 1 or Task 2 before submitting for review.');
  }

  const evalId = buildEvaluationIdForAttempt(attempt.id);
  const safeAttemptId = attempt.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  const candidateName = (
    candidateDisplayName ||
    user.displayName ||
    'IELTS Candidate'
  )
    .trim()
    .slice(0, 120);

  const task1Words = Math.min(5000, countWords(t1));
  const task2Words = Math.min(5000, countWords(t2));
  const path = `evaluations/${evalId}`;
  const ref = doc(db, 'evaluations', evalId);

  try {
    const token = await user.getIdToken();
    const serverResp = await fetch('/api/writing/submit-examiner', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        task1: t1,
        task2: t2,
        attemptId: safeAttemptId,
        testId: attempt.testId,
        candidateName,
      }),
    });
    if (serverResp.ok) {
      const data = await serverResp.json();
      return data as EvaluationRecord;
    }
  } catch (serverErr) {
    console.warn('Server submission failed, trying direct Firestore:', serverErr);
  }

  try {
    const directSnap = await getDoc(ref);
    if (directSnap.exists()) {
      return parseEvaluation(directSnap.id, directSnap.data() as Record<string, unknown>);
    }

    const existingSnap = await getDocs(
      query(collection(db, 'evaluations'), where('candidateId', '==', user.uid), limit(50))
    );
    const alreadySubmitted = existingSnap.docs.find(
      (d) => d.id === evalId || d.data()?.attemptId === safeAttemptId
    );
    if (alreadySubmitted) {
      return parseEvaluation(
        alreadySubmitted.id,
        alreadySubmitted.data() as Record<string, unknown>
      );
    }

    await setDoc(ref, {
      id: evalId,
      candidateId: user.uid,
      candidateName,
      attemptId: safeAttemptId,
      testId: attempt.testId,
      module: 'writing',
      status: 'submitted',
      writingTask1: t1,
      writingTask2: t2,
      task1Words,
      task2Words,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    const nowIso = new Date().toISOString();
    return {
      id: evalId,
      candidateId: user.uid,
      candidateName,
      attemptId: safeAttemptId,
      testId: attempt.testId,
      module: 'writing',
      status: 'submitted',
      writingTask1: t1,
      writingTask2: t2,
      task1Words,
      task2Words,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function withdrawEvaluation(evalId: string): Promise<void> {
  const path = `evaluations/${evalId}`;
  try {
    await deleteDoc(doc(db, 'evaluations', evalId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchCandidateEvaluations(uid: string): Promise<EvaluationRecord[]> {
  const path = 'evaluations';
  try {
    const q = query(
      collection(db, 'evaluations'),
      where('candidateId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    return sortByNewest(
      snap.docs.map((d) => parseEvaluation(d.id, d.data() as Record<string, unknown>))
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export interface ExaminerQueueData {
  unclaimed: EvaluationRecord[];
  myClaims: EvaluationRecord[];
  completed: EvaluationRecord[];
  allForAdmin: EvaluationRecord[];
}

export async function fetchExaminerQueue(
  examinerUid: string,
  role: UserRole
): Promise<ExaminerQueueData> {
  const path = 'evaluations';
  try {
    if (role === 'admin') {
      const snap = await getDocs(query(collection(db, 'evaluations'), limit(100)));
      const all = sortByNewest(
        snap.docs.map((d) => parseEvaluation(d.id, d.data() as Record<string, unknown>))
      );
      return {
        unclaimed: all.filter((e) => e.status === 'submitted'),
        myClaims: all.filter((e) => e.status === 'claimed' && e.assignedExaminerId === examinerUid),
        completed: all.filter((e) => e.status === 'scored'),
        allForAdmin: all,
      };
    }

    // Regular examiner queries strictly match Firestore rule filters
    const [unclaimedSnap, assignedSnap] = await Promise.all([
      getDocs(
        query(collection(db, 'evaluations'), where('status', '==', 'submitted'), limit(50))
      ),
      getDocs(
        query(
          collection(db, 'evaluations'),
          where('assignedExaminerId', '==', examinerUid),
          limit(50)
        )
      ),
    ]);

    const unclaimed = sortByNewest(
      unclaimedSnap.docs
        .map((d) => parseEvaluation(d.id, d.data() as Record<string, unknown>))
        .filter((e) => e.candidateId !== examinerUid)
    );
    const assigned = sortByNewest(
      assignedSnap.docs.map((d) => parseEvaluation(d.id, d.data() as Record<string, unknown>))
    );

    return {
      unclaimed,
      myClaims: assigned.filter((e) => e.status === 'claimed'),
      completed: assigned.filter((e) => e.status === 'scored'),
      allForAdmin: [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function claimEvaluation(
  evalId: string,
  examinerUid: string,
  examinerName: string
): Promise<EvaluationRecord> {
  const path = `evaluations/${evalId}`;
  const ref = doc(db, 'evaluations', evalId);
  const safeName = (examinerName || 'Examiner').trim().slice(0, 120);

  try {
    return await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        throw new Error('This submission is no longer available.');
      }
      const data = snap.data() as Record<string, unknown>;
      if (data.status !== 'submitted') {
        throw new Error('This submission has already been claimed by another examiner.');
      }

      tx.update(ref, {
        status: 'claimed',
        assignedExaminerId: examinerUid,
        assignedExaminerName: safeName,
        claimedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const parsed = parseEvaluation(snap.id, data);
      const nowIso = new Date().toISOString();
      return {
        ...parsed,
        status: 'claimed',
        assignedExaminerId: examinerUid,
        assignedExaminerName: safeName,
        claimedAtIso: nowIso,
        updatedAtIso: nowIso,
      };
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes('already been claimed')) {
      throw error;
    }
    if (error instanceof Error && error.message.includes('no longer available')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function releaseEvaluationClaim(evalId: string): Promise<void> {
  const path = `evaluations/${evalId}`;
  try {
    await updateDoc(doc(db, 'evaluations', evalId), {
      status: 'submitted',
      assignedExaminerId: deleteField(),
      assignedExaminerName: deleteField(),
      claimedAt: deleteField(),
      task1Score: deleteField(),
      task2Score: deleteField(),
      overallBand: deleteField(),
      overallComment: deleteField(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

interface SaveEvaluationScorePayload {
  task1Score: WritingTaskScore;
  task2Score: WritingTaskScore;
  overallBand: number;
  overallComment: string;
}

function sanitizeTaskScore(score: WritingTaskScore): WritingTaskScore {
  const cleanCriteria = {
    taskResponse: Math.max(0, Math.min(9, Math.round(score.taskResponse))),
    coherence: Math.max(0, Math.min(9, Math.round(score.coherence))),
    lexical: Math.max(0, Math.min(9, Math.round(score.lexical))),
    grammar: Math.max(0, Math.min(9, Math.round(score.grammar))),
  };
  return {
    ...cleanCriteria,
    band: calculateTaskBand(cleanCriteria),
    feedback: score.feedback.slice(0, 4000),
  };
}

export async function saveEvaluationDraft(
  evalId: string,
  payload: SaveEvaluationScorePayload
): Promise<EvaluationRecord> {
  const path = `evaluations/${evalId}`;
  const ref = doc(db, 'evaluations', evalId);
  const t1 = sanitizeTaskScore(payload.task1Score);
  const t2 = sanitizeTaskScore(payload.task2Score);
  const overallBand = calculateOverallWritingBand(t1.band, t2.band);
  const overallComment = payload.overallComment.slice(0, 4000);

  try {
    await updateDoc(ref, {
      task1Score: t1,
      task2Score: t2,
      overallBand,
      overallComment,
      updatedAt: serverTimestamp(),
    });
    const fresh = await getDoc(ref);
    return parseEvaluation(fresh.id, (fresh.data() || {}) as Record<string, unknown>);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function publishEvaluationScore(
  evalId: string,
  payload: SaveEvaluationScorePayload
): Promise<EvaluationRecord> {
  const path = `evaluations/${evalId}`;
  const ref = doc(db, 'evaluations', evalId);
  const t1 = sanitizeTaskScore(payload.task1Score);
  const t2 = sanitizeTaskScore(payload.task2Score);
  const overallBand = calculateOverallWritingBand(t1.band, t2.band);
  const overallComment = payload.overallComment.slice(0, 4000);

  try {
    await updateDoc(ref, {
      status: 'scored',
      task1Score: t1,
      task2Score: t2,
      overallBand,
      overallComment,
      scoredAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    const fresh = await getDoc(ref);
    return parseEvaluation(fresh.id, (fresh.data() || {}) as Record<string, unknown>);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
