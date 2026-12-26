import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export const LISTENING_PLAN_ID = 'listening_10_day';
export const READING_PLAN_ID = 'reading_10_day';

const STORAGE_LOCAL_LISTENING_PLAN = 'ielts_plan_listening_10_day';
const STORAGE_LOCAL_READING_PLAN = 'ielts_plan_reading_10_day';

const MAX_TASKS_KEYS = 120;
const MAX_NOTE_KEYS = 15;
const MAX_NOTE_LEN = 1200;

export type StudyPlanType = 'listening_10_day' | 'reading_10_day';

export interface StudyPlanProgress {
  id: string;
  ownerId: string;
  planType: StudyPlanType;
  completedTasks: Record<string, boolean>;
  dayNotes: Record<string, string>;
  weakestPart?: 1 | 2 | 3 | 4;
  day1Score?: number;
  day6Score?: number;
  updatedAtIso?: string;
}

function createEmptyPlan(
  planId: string,
  planType: StudyPlanType,
  defaultWeakPart: 1 | 2 | 3 | 4,
  ownerId = 'local'
): StudyPlanProgress {
  return {
    id: planId,
    ownerId,
    planType,
    completedTasks: {},
    dayNotes: {},
    weakestPart: defaultWeakPart,
  };
}

function sanitizeCompletedTasks(raw: unknown): Record<string, boolean> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<string, boolean> = {};
  let count = 0;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (count >= MAX_TASKS_KEYS) break;
    if (typeof k === 'string' && k.length > 0 && k.length <= 40 && typeof v === 'boolean') {
      if (v) {
        result[k] = true;
        count += 1;
      }
    }
  }
  return result;
}

function sanitizeDayNotes(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<string, string> = {};
  let count = 0;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (count >= MAX_NOTE_KEYS) break;
    if (typeof k === 'string' && /^day([1-9]|10)$/.test(k) && typeof v === 'string') {
      const trimmed = v.slice(0, MAX_NOTE_LEN);
      if (trimmed.length > 0) {
        result[k] = trimmed;
        count += 1;
      }
    }
  }
  return result;
}

function sanitizeScore(raw: unknown): number | undefined {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return undefined;
  return Math.max(0, Math.min(40, Math.round(raw)));
}

function sanitizeWeakPart(raw: unknown): 1 | 2 | 3 | 4 | undefined {
  if (raw === 1 || raw === 2 || raw === 3 || raw === 4) return raw;
  return undefined;
}

function loadLocalPlan(
  storageKey: string,
  planId: string,
  planType: StudyPlanType,
  defaultWeakPart: 1 | 2 | 3 | 4
): StudyPlanProgress {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return createEmptyPlan(planId, planType, defaultWeakPart, 'local');
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return {
      id: planId,
      ownerId: typeof parsed.ownerId === 'string' && parsed.ownerId.length > 0 ? parsed.ownerId : 'local',
      planType,
      completedTasks: sanitizeCompletedTasks(parsed.completedTasks),
      dayNotes: sanitizeDayNotes(parsed.dayNotes),
      weakestPart: sanitizeWeakPart(parsed.weakestPart) ?? defaultWeakPart,
      day1Score: sanitizeScore(parsed.day1Score),
      day6Score: sanitizeScore(parsed.day6Score),
      updatedAtIso: typeof parsed.updatedAtIso === 'string' ? parsed.updatedAtIso : undefined,
    };
  } catch {
    return createEmptyPlan(planId, planType, defaultWeakPart, 'local');
  }
}

function saveLocalPlan(storageKey: string, plan: StudyPlanProgress): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify(plan));
  } catch {
    // ignore storage errors
  }
}

async function fetchPlan(
  uid: string,
  planId: string,
  planType: StudyPlanType,
  defaultWeakPart: 1 | 2 | 3 | 4
): Promise<StudyPlanProgress> {
  const path = `users/${uid}/studyPlans/${planId}`;
  const ref = doc(db, 'users', uid, 'studyPlans', planId);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      return createEmptyPlan(planId, planType, defaultWeakPart, uid);
    }
    const data = snap.data() as Record<string, unknown>;
    return {
      id: planId,
      ownerId: uid,
      planType,
      completedTasks: sanitizeCompletedTasks(data.completedTasks),
      dayNotes: sanitizeDayNotes(data.dayNotes),
      weakestPart: sanitizeWeakPart(data.weakestPart) ?? defaultWeakPart,
      day1Score: sanitizeScore(data.day1Score),
      day6Score: sanitizeScore(data.day6Score),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

async function savePlan(
  uid: string,
  planId: string,
  planType: StudyPlanType,
  plan: StudyPlanProgress
): Promise<StudyPlanProgress> {
  const path = `users/${uid}/studyPlans/${planId}`;
  const ref = doc(db, 'users', uid, 'studyPlans', planId);

  const completedTasks = sanitizeCompletedTasks(plan.completedTasks);
  const dayNotes = sanitizeDayNotes(plan.dayNotes);
  const weakestPart = sanitizeWeakPart(plan.weakestPart);
  const day1Score = sanitizeScore(plan.day1Score);
  const day6Score = sanitizeScore(plan.day6Score);

  const payload: Record<string, unknown> = {
    id: planId,
    ownerId: uid,
    planType,
    completedTasks,
    dayNotes,
    updatedAt: serverTimestamp(),
  };
  if (weakestPart !== undefined) payload.weakestPart = weakestPart;
  if (day1Score !== undefined) payload.day1Score = day1Score;
  if (day6Score !== undefined) payload.day6Score = day6Score;

  try {
    await setDoc(ref, payload);
    return {
      id: planId,
      ownerId: uid,
      planType,
      completedTasks,
      dayNotes,
      weakestPart,
      day1Score,
      day6Score,
      updatedAtIso: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function createEmptyListeningPlan(ownerId = 'local'): StudyPlanProgress {
  return createEmptyPlan(LISTENING_PLAN_ID, 'listening_10_day', 3, ownerId);
}

export function loadLocalListeningPlan(): StudyPlanProgress {
  return loadLocalPlan(STORAGE_LOCAL_LISTENING_PLAN, LISTENING_PLAN_ID, 'listening_10_day', 3);
}

export function saveLocalListeningPlan(plan: StudyPlanProgress): void {
  saveLocalPlan(STORAGE_LOCAL_LISTENING_PLAN, plan);
}

export function fetchListeningPlan(uid: string): Promise<StudyPlanProgress> {
  return fetchPlan(uid, LISTENING_PLAN_ID, 'listening_10_day', 3);
}

export function saveListeningPlan(uid: string, plan: StudyPlanProgress): Promise<StudyPlanProgress> {
  return savePlan(uid, LISTENING_PLAN_ID, 'listening_10_day', plan);
}

export function createEmptyReadingPlan(ownerId = 'local'): StudyPlanProgress {
  return createEmptyPlan(READING_PLAN_ID, 'reading_10_day', 3, ownerId);
}

export function loadLocalReadingPlan(): StudyPlanProgress {
  return loadLocalPlan(STORAGE_LOCAL_READING_PLAN, READING_PLAN_ID, 'reading_10_day', 3);
}

export function saveLocalReadingPlan(plan: StudyPlanProgress): void {
  saveLocalPlan(STORAGE_LOCAL_READING_PLAN, plan);
}

export function fetchReadingPlan(uid: string): Promise<StudyPlanProgress> {
  return fetchPlan(uid, READING_PLAN_ID, 'reading_10_day', 3);
}

export function saveReadingPlan(uid: string, plan: StudyPlanProgress): Promise<StudyPlanProgress> {
  return savePlan(uid, READING_PLAN_ID, 'reading_10_day', plan);
}
