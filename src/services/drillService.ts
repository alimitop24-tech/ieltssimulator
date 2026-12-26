import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  DrillMode,
  DrillRecord,
  QuestionTypeCategory,
  SaveDrillPayload,
  TestId,
} from '../types/exam';
import { ALL_TEST_IDS, parseHighlights, serializeHighlights } from './firestoreService';

const STORAGE_LOCAL_DRILLS = 'ielts15_local_drills';
const MAX_DRILL_KEY_LEN = 120;
const MAX_SECTION_LABEL_LEN = 160;
const MAX_COMPLETED_ISO_LEN = 40;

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

function isTestId(val: unknown): val is TestId {
  return typeof val === 'string' && (ALL_TEST_IDS as string[]).includes(val);
}

function isQuestionType(val: unknown): val is QuestionTypeCategory {
  return typeof val === 'string' && VALID_QUESTION_TYPES.has(val);
}

function timestampToIso(val: unknown): string | undefined {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string' && val.length > 0) {
    return val;
  }
  return undefined;
}

function buildSafeDrillId(): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `drill-${Date.now()}-${rand}`;
}

export function loadLocalDrills(): DrillRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_LOCAL_DRILLS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is DrillRecord => {
        if (!item || typeof item !== 'object') return false;
        const r = item as Record<string, unknown>;
        return isTestId(r.testId) && isQuestionType(r.questionType) && typeof r.id === 'string';
      })
      .slice(0, 100);
  } catch {
    return [];
  }
}

export function saveLocalDrills(records: DrillRecord[]): void {
  try {
    localStorage.setItem(STORAGE_LOCAL_DRILLS, JSON.stringify(records.slice(0, 100)));
  } catch {
    // ignore storage errors
  }
}

export async function fetchUserDrills(uid: string): Promise<DrillRecord[]> {
  const path = `users/${uid}/drills`;
  try {
    const q = query(
      collection(db, 'users', uid, 'drills'),
      where('ownerId', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    const records: DrillRecord[] = snap.docs
      .map((d) => {
        const data = d.data();
        if (!isTestId(data.testId) || !isQuestionType(data.questionType)) {
          return null;
        }
        const totalQuestions = Math.max(
          1,
          Math.min(40, Number.isFinite(data.totalQuestions) ? Math.round(Number(data.totalQuestions)) : 1)
        );
        const rawScore = Math.max(
          0,
          Math.min(totalQuestions, Number.isFinite(data.rawScore) ? Math.round(Number(data.rawScore)) : 0)
        );
        const accuracyPct = Math.max(
          0,
          Math.min(100, Number.isFinite(data.accuracyPct) ? Math.round(Number(data.accuracyPct)) : 0)
        );
        const mode: DrillMode = data.mode === 'retry_missed' ? 'retry_missed' : 'standard';
        const module: 'listening' | 'reading' =
          data.module === 'listening' ? 'listening' : 'reading';
        const part = Math.max(1, Math.min(4, Number.isFinite(data.part) ? Math.round(Number(data.part)) : 1));
        const timeSpentSeconds = Math.max(
          0,
          Math.min(86400, Number.isFinite(data.timeSpentSeconds) ? Math.round(Number(data.timeSpentSeconds)) : 0)
        );

        const rHighlights = parseHighlights(data.readingHighlights);
        const rec: DrillRecord = {
          id: String(data.id ?? d.id),
          ownerId: String(data.ownerId ?? uid),
          drillKey: String(data.drillKey ?? '').slice(0, MAX_DRILL_KEY_LEN),
          testId: data.testId,
          module,
          part,
          questionType: data.questionType,
          sectionLabel: String(data.sectionLabel ?? '').slice(0, MAX_SECTION_LABEL_LEN),
          rawScore,
          totalQuestions,
          accuracyPct,
          timeSpentSeconds,
          timed: Boolean(data.timed),
          mode,
          ...(rHighlights.length > 0 ? { readingHighlights: rHighlights } : {}),
          completedAtIso: String(data.completedAtIso ?? timestampToIso(data.createdAt) ?? new Date().toISOString()).slice(0, MAX_COMPLETED_ISO_LEN),
          createdAtIso: timestampToIso(data.createdAt),
        };
        return rec;
      })
      .filter((r): r is DrillRecord => r !== null);

    return records.sort((a, b) =>
      (b.completedAtIso || b.createdAtIso || '').localeCompare(a.completedAtIso || a.createdAtIso || '')
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createDrillRecord(
  uid: string,
  payload: SaveDrillPayload
): Promise<DrillRecord> {
  const drillId = buildSafeDrillId();
  const path = `users/${uid}/drills/${drillId}`;
  const ref = doc(db, 'users', uid, 'drills', drillId);

  const totalQuestions = Math.max(1, Math.min(40, Math.round(payload.totalQuestions)));
  const rawScore = Math.max(0, Math.min(totalQuestions, Math.round(payload.rawScore)));
  const accuracyPct = Math.max(0, Math.min(100, Math.round(payload.accuracyPct)));
  const part = Math.max(1, Math.min(4, Math.round(payload.part)));
  const timeSpentSeconds = Math.max(0, Math.min(86400, Math.round(payload.timeSpentSeconds)));
  const drillKey = payload.drillKey.trim().slice(0, MAX_DRILL_KEY_LEN) || `${payload.testId}_${payload.module}_p${part}`;
  const sectionLabel = payload.sectionLabel.trim().slice(0, MAX_SECTION_LABEL_LEN) || `Section ${part}`;
  const completedAtIso = payload.completedAtIso.slice(0, MAX_COMPLETED_ISO_LEN);

  const serializedHighlights =
    payload.readingHighlights && payload.readingHighlights.length > 0
      ? serializeHighlights(payload.readingHighlights)
      : [];

  const docPayload: Record<string, unknown> = {
    id: drillId,
    ownerId: uid,
    drillKey,
    testId: payload.testId,
    module: payload.module,
    part,
    questionType: payload.questionType,
    sectionLabel,
    rawScore,
    totalQuestions,
    accuracyPct,
    timeSpentSeconds,
    timed: Boolean(payload.timed),
    mode: payload.mode,
    completedAtIso,
    createdAt: serverTimestamp(),
  };

  if (serializedHighlights.length > 0) {
    docPayload.readingHighlights = serializedHighlights;
  }

  try {
    await setDoc(ref, docPayload);
    return {
      id: drillId,
      ownerId: uid,
      drillKey,
      testId: payload.testId,
      module: payload.module,
      part,
      questionType: payload.questionType,
      sectionLabel,
      rawScore,
      totalQuestions,
      accuracyPct,
      timeSpentSeconds,
      timed: Boolean(payload.timed),
      mode: payload.mode,
      ...(serializedHighlights.length > 0 ? { readingHighlights: serializedHighlights } : {}),
      completedAtIso,
      createdAtIso: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteDrillRecord(uid: string, drillId: string): Promise<void> {
  const path = `users/${uid}/drills/${drillId}`;
  const ref = doc(db, 'users', uid, 'drills', drillId);
  try {
    await deleteDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
