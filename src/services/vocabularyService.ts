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
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  SaveVocabularyPayload,
  TestId,
  VocabularyItem,
  VocabularyStatus,
} from '../types/exam';
import { ALL_TEST_IDS } from './firestoreService';

const MAX_WORD_LEN = 120;
const MAX_MEANING_LEN = 600;
const MAX_CONTEXT_LEN = 500;
const MAX_PASSAGE_TITLE_LEN = 160;
const MAX_REVIEW_COUNT = 10000;

function isTestId(val: unknown): val is TestId {
  return typeof val === 'string' && (ALL_TEST_IDS as string[]).includes(val);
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

export const SPELLING_MISTAKE_TAG = 'Spelling Mistake';

export function isSpellingMistakeItem(item: Pick<VocabularyItem, 'passageTitle'>): boolean {
  return (item.passageTitle ?? '').startsWith(SPELLING_MISTAKE_TAG);
}

export function normalizeWordKey(word: string): string {
  return word.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function extractSentenceContext(fullText: string, start: number, end: number): string {
  if (!fullText) return '';
  const safeStart = Math.max(0, Math.min(fullText.length, start));
  const safeEnd = Math.max(safeStart, Math.min(fullText.length, end));

  let sentStart = safeStart;
  while (sentStart > 0) {
    const ch = fullText[sentStart - 1];
    if (ch === '\n' || ((ch === '.' || ch === '!' || ch === '?') && (fullText[sentStart] === ' ' || fullText[sentStart] === '\n'))) {
      break;
    }
    sentStart--;
  }

  let sentEnd = safeEnd;
  while (sentEnd < fullText.length) {
    const ch = fullText[sentEnd];
    if (ch === '\n') break;
    if (ch === '.' || ch === '!' || ch === '?') {
      sentEnd++;
      break;
    }
    sentEnd++;
  }

  let snippet = fullText.slice(sentStart, sentEnd).replace(/\s+/g, ' ').trim();
  if (snippet.length > MAX_CONTEXT_LEN) {
    const focusStart = Math.max(0, safeStart - sentStart - 140);
    const focusEnd = Math.min(snippet.length, focusStart + MAX_CONTEXT_LEN - 6);
    const prefix = focusStart > 0 ? '... ' : '';
    const suffix = focusEnd < snippet.length ? ' ...' : '';
    snippet = `${prefix}${snippet.slice(focusStart, focusEnd).trim()}${suffix}`;
  }
  return snippet.slice(0, MAX_CONTEXT_LEN);
}

function buildSafeWordId(): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `vocab-${Date.now()}-${rand}`;
}

export async function fetchUserVocabulary(uid: string): Promise<VocabularyItem[]> {
  const path = `users/${uid}/vocabulary`;
  try {
    const q = query(
      collection(db, 'users', uid, 'vocabulary'),
      where('ownerId', '==', uid),
      limit(200)
    );
    const snap = await getDocs(q);
    const items: VocabularyItem[] = snap.docs.map((d) => {
      const data = d.data();
      const status: VocabularyStatus = data.status === 'mastered' ? 'mastered' : 'learning';
      const item: VocabularyItem = {
        id: String(data.id ?? d.id),
        ownerId: String(data.ownerId ?? uid),
        word: String(data.word ?? '').slice(0, MAX_WORD_LEN),
        meaning: typeof data.meaning === 'string' ? data.meaning.slice(0, MAX_MEANING_LEN) : '',
        context: typeof data.context === 'string' ? data.context.slice(0, MAX_CONTEXT_LEN) : '',
        status,
        reviewCount:
          typeof data.reviewCount === 'number' && Number.isFinite(data.reviewCount)
            ? Math.max(0, Math.min(MAX_REVIEW_COUNT, Math.floor(data.reviewCount)))
            : 0,
        lastReviewedAtIso: timestampToIso(data.lastReviewedAt),
        createdAtIso: timestampToIso(data.createdAt),
        updatedAtIso: timestampToIso(data.updatedAt),
      };
      if (isTestId(data.testId)) {
        item.testId = data.testId;
      }
      if (typeof data.passageTitle === 'string' && data.passageTitle.trim().length > 0) {
        item.passageTitle = data.passageTitle.slice(0, MAX_PASSAGE_TITLE_LEN);
      }
      return item;
    });
    return items.sort((a, b) => (b.createdAtIso ?? '').localeCompare(a.createdAtIso ?? ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createVocabularyItem(
  uid: string,
  payload: SaveVocabularyPayload
): Promise<VocabularyItem> {
  const word = payload.word.replace(/\s+/g, ' ').trim().slice(0, MAX_WORD_LEN);
  if (!word) {
    throw new Error('Please enter a word or short phrase to save.');
  }
  const meaning = (payload.meaning ?? '').trim().slice(0, MAX_MEANING_LEN);
  const context = (payload.context ?? '').replace(/\s+/g, ' ').trim().slice(0, MAX_CONTEXT_LEN);
  const wordId = buildSafeWordId();
  const path = `users/${uid}/vocabulary/${wordId}`;
  const ref = doc(db, 'users', uid, 'vocabulary', wordId);

  const docPayload: Record<string, unknown> = {
    id: wordId,
    ownerId: uid,
    word,
    meaning,
    context,
    status: 'learning',
    reviewCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (payload.testId && isTestId(payload.testId)) {
    docPayload.testId = payload.testId;
  }
  if (payload.passageTitle && payload.passageTitle.trim().length > 0) {
    docPayload.passageTitle = payload.passageTitle.trim().slice(0, MAX_PASSAGE_TITLE_LEN);
  }

  try {
    await setDoc(ref, docPayload);
    const nowIso = new Date().toISOString();
    return {
      id: wordId,
      ownerId: uid,
      word,
      meaning,
      context,
      testId: payload.testId && isTestId(payload.testId) ? payload.testId : undefined,
      passageTitle: payload.passageTitle?.trim().slice(0, MAX_PASSAGE_TITLE_LEN) || undefined,
      status: 'learning',
      reviewCount: 0,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateVocabularyCard(
  uid: string,
  wordId: string,
  updates: { word: string; meaning: string; context: string }
): Promise<void> {
  const word = updates.word.replace(/\s+/g, ' ').trim().slice(0, MAX_WORD_LEN);
  if (!word) {
    throw new Error('Word cannot be empty.');
  }
  const meaning = updates.meaning.trim().slice(0, MAX_MEANING_LEN);
  const context = updates.context.replace(/\s+/g, ' ').trim().slice(0, MAX_CONTEXT_LEN);
  const path = `users/${uid}/vocabulary/${wordId}`;
  const ref = doc(db, 'users', uid, 'vocabulary', wordId);
  try {
    await updateDoc(ref, {
      word,
      meaning,
      context,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function recordVocabularyReview(
  uid: string,
  wordId: string,
  nextStatus: VocabularyStatus,
  nextReviewCount: number,
  meaningUpdate?: string
): Promise<void> {
  const safeCount = Math.max(0, Math.min(MAX_REVIEW_COUNT, Math.floor(nextReviewCount)));
  const path = `users/${uid}/vocabulary/${wordId}`;
  const ref = doc(db, 'users', uid, 'vocabulary', wordId);

  const payload: Record<string, unknown> = {
    status: nextStatus,
    reviewCount: safeCount,
    lastReviewedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (typeof meaningUpdate === 'string') {
    payload.meaning = meaningUpdate.trim().slice(0, MAX_MEANING_LEN);
  }

  try {
    await updateDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteVocabularyItem(uid: string, wordId: string): Promise<void> {
  const path = `users/${uid}/vocabulary/${wordId}`;
  const ref = doc(db, 'users', uid, 'vocabulary', wordId);
  try {
    await deleteDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
