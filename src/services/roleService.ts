import { User } from 'firebase/auth';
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
  Timestamp,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { RoleInviteRecord, StaffRoleRecord, UserRole } from '../types/exam';

const BOOTSTRAP_ADMIN_EMAIL = 'alim.itop24@gmail.com';

const EMAIL_KEY_REGEX = /^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/;

function normalizeEmailKey(rawEmail: string): string {
  return rawEmail.trim().toLowerCase();
}

export function isValidEmailAddress(rawEmail: string): boolean {
  const normalized = normalizeEmailKey(rawEmail);
  return normalized.length >= 3 && normalized.length <= 200 && EMAIL_KEY_REGEX.test(normalized);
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

/**
 * Resolves the signed-in user's authoritative role from Firestore.
 * - Checks /staffRoles/{uid} first.
 * - Bootstraps the configured initial Admin account on first verified sign-in.
 * - Automatically claims a matching pending /roleInvites/{email} record atomically.
 */
export async function resolveCurrentUserRole(user: User): Promise<UserRole> {
  if (!user.emailVerified || !user.email) {
    return 'candidate';
  }

  const emailKey = normalizeEmailKey(user.email);
  const displayName = (user.displayName || emailKey.split('@')[0] || 'Staff Member').slice(0, 120);
  const roleRef = doc(db, 'staffRoles', user.uid);

  // 1. Check existing authoritative staff role
  try {
    const roleSnap = await getDoc(roleRef);
    if (roleSnap.exists()) {
      const data = roleSnap.data();
      if (data.role === 'admin' || emailKey === BOOTSTRAP_ADMIN_EMAIL) {
        return 'admin';
      }
      if (data.role === 'examiner') {
        return 'examiner';
      }
    }
  } catch {
    // Fall through to bootstrap/invite check
  }

  // 2. Bootstrap initial Admin account safely (verified email enforced in firestore.rules)
  if (emailKey === BOOTSTRAP_ADMIN_EMAIL) {
    try {
      await setDoc(roleRef, {
        uid: user.uid,
        email: emailKey,
        displayName,
        role: 'admin',
        assignedBy: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Rules still authorize bootstrapped admin even if role doc write is retried later
    }
    return 'admin';
  }

  // 3. Check for a pending email-based Examiner invite and claim it atomically
  if (isValidEmailAddress(emailKey)) {
    const inviteRef = doc(db, 'roleInvites', emailKey);
    try {
      const inviteSnap = await getDoc(inviteRef);
      if (inviteSnap.exists()) {
        const inviteData = inviteSnap.data();
        if (inviteData.status === 'pending' && inviteData.role === 'examiner') {
          const batch = writeBatch(db);
          batch.set(roleRef, {
            uid: user.uid,
            email: emailKey,
            displayName,
            role: 'examiner',
            assignedBy: String(inviteData.invitedBy || 'admin').slice(0, 128),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          batch.update(inviteRef, {
            status: 'accepted',
            claimedByUid: user.uid,
            updatedAt: serverTimestamp(),
          });
          await batch.commit();
          return 'examiner';
        }
      }
    } catch {
      // No invite or already claimed/revoked
    }
  }

  return 'candidate';
}

export async function listStaffRoles(): Promise<StaffRoleRecord[]> {
  const path = 'staffRoles';
  try {
    const snap = await getDocs(query(collection(db, 'staffRoles'), limit(200)));
    const list: StaffRoleRecord[] = snap.docs
      .map((d) => {
        const data = d.data();
        return {
          uid: String(data.uid ?? d.id),
          email: String(data.email ?? ''),
          displayName: String(data.displayName ?? 'Staff Member'),
          role: data.role === 'admin' ? 'admin' : 'examiner',
          assignedBy: String(data.assignedBy ?? ''),
          createdAtIso: timestampToIso(data.createdAt),
          updatedAtIso: timestampToIso(data.updatedAt),
        };
      });
    return list.sort((a, b) => {
      if (a.role !== b.role) return a.role === 'admin' ? -1 : 1;
      return a.displayName.localeCompare(b.displayName);
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listRoleInvites(): Promise<RoleInviteRecord[]> {
  const path = 'roleInvites';
  try {
    const snap = await getDocs(query(collection(db, 'roleInvites'), limit(200)));
    const list: RoleInviteRecord[] = snap.docs
      .map((d) => {
        const data = d.data();
        return {
          email: String(data.email ?? d.id),
          role: 'examiner',
          label: typeof data.label === 'string' && data.label.trim() ? data.label : undefined,
          status: data.status === 'accepted' ? 'accepted' : 'pending',
          invitedBy: String(data.invitedBy ?? ''),
          claimedByUid: typeof data.claimedByUid === 'string' ? data.claimedByUid : undefined,
          createdAtIso: timestampToIso(data.createdAt),
          updatedAtIso: timestampToIso(data.updatedAt),
        };
      });
    return list.sort((a, b) => {
      if (a.status !== b.status) return a.status === 'pending' ? -1 : 1;
      return a.email.localeCompare(b.email);
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function inviteExaminerByEmail(
  adminUid: string,
  rawEmail: string,
  rawLabel?: string
): Promise<RoleInviteRecord> {
  const emailKey = normalizeEmailKey(rawEmail);
  if (!isValidEmailAddress(emailKey)) {
    throw new Error('Please enter a valid Google email address.');
  }
  if (emailKey === BOOTSTRAP_ADMIN_EMAIL) {
    throw new Error('The primary Admin account already has full examiner access.');
  }

  const label = (rawLabel || '').trim().slice(0, 120);
  const path = `roleInvites/${emailKey}`;
  const ref = doc(db, 'roleInvites', emailKey);

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      const existingData = existingSnap.data();
      if (existingData.status === 'pending') {
        throw new Error('A pending invitation already exists for this email.');
      }
      if (existingData.status === 'accepted') {
        throw new Error('This email already has active examiner access.');
      }
    }

    const payload: Record<string, unknown> = {
      email: emailKey,
      role: 'examiner',
      status: 'pending',
      invitedBy: adminUid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (label) {
      payload.label = label;
    }

    await setDoc(ref, payload);
    return {
      email: emailKey,
      role: 'examiner',
      label: label || undefined,
      status: 'pending',
      invitedBy: adminUid,
      createdAtIso: new Date().toISOString(),
      updatedAtIso: new Date().toISOString(),
    };
  } catch (error) {
    if (error instanceof Error && !error.message.includes('permission') && !error.message.includes('Missing')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function revokeRoleInvite(email: string, claimedByUid?: string): Promise<void> {
  const emailKey = normalizeEmailKey(email);
  const path = `roleInvites/${emailKey}`;
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'roleInvites', emailKey));
    if (claimedByUid && /^[a-zA-Z0-9_-]{1,128}$/.test(claimedByUid)) {
      batch.delete(doc(db, 'staffRoles', claimedByUid));
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function revokeStaffRole(uid: string, email?: string): Promise<void> {
  const path = `staffRoles/${uid}`;
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'staffRoles', uid));
    if (email) {
      const emailKey = normalizeEmailKey(email);
      if (isValidEmailAddress(emailKey)) {
        batch.delete(doc(db, 'roleInvites', emailKey));
      }
    }
    await batch.commit();
  } catch {
    // Fall back to deleting just the staff role doc if invite didn't exist
    try {
      await deleteDoc(doc(db, 'staffRoles', uid));
    } catch (innerError) {
      handleFirestoreError(innerError, OperationType.DELETE, path);
    }
  }
}
