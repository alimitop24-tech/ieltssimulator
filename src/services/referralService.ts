import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { ALL_TEST_IDS } from './firestoreService';
import {
  ExamScope,
  ReferralCredit,
  ReferralSummary,
  ReferralUnlockRecord,
  TestId,
} from '../types/exam';

export const MAX_REFERRAL_UNLOCKS = 3;

const REFERRAL_SLOTS: readonly ('slot_1' | 'slot_2' | 'slot_3')[] = ['slot_1', 'slot_2', 'slot_3'];
const STORAGE_PENDING_REF = 'ielts_pending_ref_code';
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function isPaidTestId(val: unknown): val is TestId {
  return typeof val === 'string' && val !== 'test1' && (ALL_TEST_IDS as string[]).includes(val);
}

function toIso(val: unknown): string | undefined {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  return undefined;
}

export function normalizeReferralCode(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  return /^[A-Z0-9]{6,12}$/.test(cleaned) ? cleaned : null;
}

export function getPendingReferralCode(): string | null {
  try {
    return normalizeReferralCode(localStorage.getItem(STORAGE_PENDING_REF));
  } catch {
    return null;
  }
}

export function setPendingReferralCode(code: string): void {
  const normalized = normalizeReferralCode(code);
  if (!normalized) return;
  try {
    localStorage.setItem(STORAGE_PENDING_REF, normalized);
  } catch {
    // Ignore storage issues
  }
}

export function clearPendingReferralCode(): void {
  try {
    localStorage.removeItem(STORAGE_PENDING_REF);
  } catch {
    // Ignore storage issues
  }
}

export function createEmptyReferralSummary(code: string | null = null): ReferralSummary {
  return {
    code,
    pendingFriendsCount: 0,
    qualifiedFriendsCount: 0,
    invitedStatus: 'none',
    unlockedTests: [],
    availableCredits: [],
    maxUnlocks: MAX_REFERRAL_UNLOCKS,
    remainingCap: MAX_REFERRAL_UNLOCKS,
    usableCredits: 0,
  };
}

function secureRandomIndex(maxExclusive: number): number {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
    let rand = 0;
    do {
      crypto.getRandomValues(buf);
      rand = buf[0];
    } while (rand >= limit);
    return rand % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

function generateCandidateCode(displayName?: string): string {
  const rawPrefix = (displayName || 'IELTS')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 4);
  const prefix = rawPrefix.length >= 2 ? rawPrefix : 'ILTS';
  const needed = 8 - prefix.length;
  let suffix = '';
  for (let i = 0; i < needed; i++) {
    suffix += CODE_ALPHABET[secureRandomIndex(CODE_ALPHABET.length)];
  }
  return `${prefix}${suffix}`;
}

async function getOrCreateReferralCode(uid: string, displayName?: string): Promise<string> {
  const ownerPath = `referralCodeOwners/${uid}`;
  try {
    const ownerRef = doc(db, 'referralCodeOwners', uid);
    const ownerSnap = await getDoc(ownerRef);
    if (ownerSnap.exists()) {
      const existingCode = normalizeReferralCode(String(ownerSnap.data()?.code ?? ''));
      if (existingCode) {
        return existingCode;
      }
    }

    // Backfill sentinel for accounts that generated a code prior to referralCodeOwners enforcement
    const existingQ = query(
      collection(db, 'referralCodes'),
      where('ownerId', '==', uid),
      limit(1)
    );
    const existingSnap = await getDocs(existingQ);
    if (!existingSnap.empty) {
      const legacyCode = existingSnap.docs[0].id;
      try {
        await setDoc(ownerRef, {
          uid,
          code: legacyCode,
          createdAt: serverTimestamp(),
        });
      } catch {
        // Non-fatal if sentinel already exists
      }
      return legacyCode;
    }

    for (let attempt = 0; attempt < 5; attempt++) {
      const candidate = generateCandidateCode(displayName);
      const codeRef = doc(db, 'referralCodes', candidate);
      const codeSnap = await getDoc(codeRef);
      if (codeSnap.exists()) continue;

      const batch = writeBatch(db);
      batch.set(codeRef, {
        code: candidate,
        ownerId: uid,
        createdAt: serverTimestamp(),
      });
      batch.set(ownerRef, {
        uid,
        code: candidate,
        createdAt: serverTimestamp(),
      });
      await batch.commit();
      return candidate;
    }
    throw new Error('Could not allocate a unique referral code.');
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, ownerPath);
  }
}

export async function claimPendingReferralForNewUser(
  uid: string,
  rawCode: string
): Promise<boolean> {
  const code = normalizeReferralCode(rawCode);
  if (!code) {
    clearPendingReferralCode();
    return false;
  }

  try {
    // Only brand-new users without an existing profile or referral record may claim a code
    const [userSnap, existingRefSnap, codeSnap] = await Promise.all([
      getDoc(doc(db, 'users', uid)),
      getDoc(doc(db, 'referrals', uid)),
      getDoc(doc(db, 'referralCodes', code)),
    ]);

    if (userSnap.exists() || existingRefSnap.exists() || !codeSnap.exists()) {
      clearPendingReferralCode();
      return false;
    }

    const codeData = codeSnap.data();
    const referrerUid = typeof codeData?.ownerId === 'string' ? codeData.ownerId : '';
    if (!referrerUid || referrerUid === uid) {
      clearPendingReferralCode();
      return false;
    }

    await setDoc(doc(db, 'referrals', uid), {
      friendUid: uid,
      referrerUid,
      referralCode: code,
      status: 'pending',
      createdAt: serverTimestamp(),
    });
    clearPendingReferralCode();
    return true;
  } catch {
    clearPendingReferralCode();
    return false;
  }
}

export async function qualifyReferralAfterAttempt(
  uid: string,
  attemptId: string,
  scope: ExamScope
): Promise<{ qualified: boolean; earnedBonusCredit: boolean }> {
  if (scope !== 'full' && scope !== 'listening' && scope !== 'reading') {
    return { qualified: false, earnedBonusCredit: false };
  }

  const refPath = `referrals/${uid}`;
  const refDoc = doc(db, 'referrals', uid);

  try {
    const snap = await getDoc(refDoc);
    if (!snap.exists()) {
      return { qualified: false, earnedBonusCredit: false };
    }
    const data = snap.data();
    if (data.status !== 'pending') {
      return { qualified: false, earnedBonusCredit: false };
    }

    await updateDoc(refDoc, {
      status: 'qualified',
      qualifyingAttemptId: attemptId,
      qualifiedAt: serverTimestamp(),
    });
    return { qualified: true, earnedBonusCredit: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, refPath);
  }
}

export async function fetchReferralSummary(
  uid: string,
  displayName?: string
): Promise<ReferralSummary> {
  const unlocksPath = `users/${uid}/referralUnlocks`;
  try {
    const [code, sentReferralsSnap, ownReferralSnap, unlocksSnap] = await Promise.all([
      getOrCreateReferralCode(uid, displayName),
      getDocs(query(collection(db, 'referrals'), where('referrerUid', '==', uid), limit(50))),
      getDoc(doc(db, 'referrals', uid)),
      getDocs(query(collection(db, unlocksPath), where('ownerId', '==', uid), limit(10))),
    ]);

    const unlockedTests: ReferralUnlockRecord[] = [];
    for (const d of unlocksSnap.docs) {
      const data = d.data();
      const slotId = data.slotId;
      if (slotId !== 'slot_1' && slotId !== 'slot_2' && slotId !== 'slot_3') continue;
      if (!isPaidTestId(data.testId)) continue;
      const rewardType = data.rewardType === 'friend' ? 'friend' : 'referrer';
      unlockedTests.push({
        slotId,
        testId: data.testId,
        rewardType,
        friendUid: String(data.friendUid ?? ''),
        claimId: String(data.claimId ?? ''),
        unlockedAtIso: toIso(data.unlockedAt),
      });
    }
    unlockedTests.sort((a, b) => a.slotId.localeCompare(b.slotId));

    const claimedIds = new Set(unlockedTests.map((u) => u.claimId));
    const availableCredits: ReferralCredit[] = [];

    let invitedStatus: 'none' | 'pending' | 'qualified' = 'none';
    if (ownReferralSnap.exists()) {
      const ownData = ownReferralSnap.data();
      invitedStatus = ownData.status === 'qualified' ? 'qualified' : 'pending';
      if (invitedStatus === 'qualified') {
        const welcomeClaimId = `welcome_${uid}`;
        if (!claimedIds.has(welcomeClaimId)) {
          availableCredits.push({
            claimId: welcomeClaimId,
            friendUid: uid,
            rewardType: 'friend',
          });
        }
      }
    }

    let pendingFriendsCount = 0;
    let qualifiedFriendsCount = 0;
    for (const d of sentReferralsSnap.docs) {
      const data = d.data();
      if (data.status === 'qualified') {
        qualifiedFriendsCount += 1;
        const friendUid = String(data.friendUid ?? d.id);
        const refClaimId = `ref_${friendUid}`;
        if (!claimedIds.has(refClaimId)) {
          availableCredits.push({
            claimId: refClaimId,
            friendUid,
            rewardType: 'referrer',
          });
        }
      } else if (data.status === 'pending') {
        pendingFriendsCount += 1;
      }
    }

    const remainingCap = Math.max(0, MAX_REFERRAL_UNLOCKS - unlockedTests.length);
    const usableCredits = Math.min(availableCredits.length, remainingCap);

    return {
      code,
      pendingFriendsCount,
      qualifiedFriendsCount,
      invitedStatus,
      unlockedTests,
      availableCredits,
      maxUnlocks: MAX_REFERRAL_UNLOCKS,
      remainingCap,
      usableCredits,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, unlocksPath);
  }
}

export async function redeemReferralCredit(
  uid: string,
  testId: TestId,
  summary: ReferralSummary
): Promise<ReferralUnlockRecord> {
  if (!isPaidTestId(testId)) {
    throw new Error('This test is already free for all accounts.');
  }
  if (summary.unlockedTests.some((u) => u.testId === testId)) {
    throw new Error('This test is already unlocked via referral.');
  }
  if (summary.remainingCap <= 0) {
    throw new Error(`You have reached the maximum of ${MAX_REFERRAL_UNLOCKS} referral unlocks.`);
  }
  const credit = summary.availableCredits[0];
  if (!credit) {
    throw new Error('You do not have an available referral credit right now.');
  }

  const usedSlots = new Set(summary.unlockedTests.map((u) => u.slotId));
  const nextSlot = REFERRAL_SLOTS.find((slot) => !usedSlots.has(slot));
  if (!nextSlot) {
    throw new Error(`You have reached the maximum of ${MAX_REFERRAL_UNLOCKS} referral unlocks.`);
  }

  const unlockPath = `users/${uid}/referralUnlocks/${nextSlot}`;
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'users', uid, 'referralUnlocks', nextSlot), {
      slotId: nextSlot,
      ownerId: uid,
      testId,
      rewardType: credit.rewardType,
      friendUid: credit.friendUid,
      claimId: credit.claimId,
      unlockedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'referralClaims', credit.claimId), {
      claimId: credit.claimId,
      userId: uid,
      friendUid: credit.friendUid,
      rewardType: credit.rewardType,
      testId,
      slotId: nextSlot,
      claimedAt: serverTimestamp(),
    });
    await batch.commit();

    return {
      slotId: nextSlot,
      testId,
      rewardType: credit.rewardType,
      friendUid: credit.friendUid,
      claimId: credit.claimId,
      unlockedAtIso: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, unlockPath);
  }
}

export function buildReferralLink(code: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://ieltssimulator.world';
  return `${origin}/?ref=${encodeURIComponent(code)}`;
}
