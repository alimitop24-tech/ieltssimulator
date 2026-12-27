import { User } from 'firebase/auth';
import { TestId } from '../types/exam';

export const FREE_TEST_IDS: ReadonlySet<TestId> = new Set<TestId>(['test1']);

export interface PaymentConfig {
  configured: boolean;
  publishableKey: string | null;
  priceCents: number;
  currency: string;
  freeTestIds?: TestId[];
}

export interface PurchaseReceipt {
  testId: TestId;
  sessionId: string;
  amountCents: number;
  currency: string;
  paidAtIso: string;
  receiptEmail: string | null;
}

interface EntitlementsResponse {
  configured: boolean;
  allTestsFree?: boolean;
  unlockedTestIds: TestId[];
  receipts: PurchaseReceipt[];
}

interface CheckoutSessionResponse {
  clientSecret: string;
  sessionId: string;
  testId: TestId;
  priceCents: number;
}

export class PaymentApiError extends Error {
  status: number;
  alreadyUnlocked?: boolean;
  receipt?: PurchaseReceipt;

  constructor(
    message: string,
    status: number,
    extra?: { alreadyUnlocked?: boolean; receipt?: PurchaseReceipt }
  ) {
    super(message);
    this.name = 'PaymentApiError';
    this.status = status;
    this.alreadyUnlocked = extra?.alreadyUnlocked;
    this.receipt = extra?.receipt;
  }
}

async function authHeaders(user: User): Promise<HeadersInit> {
  const token = await user.getIdToken();
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function fetchPaymentConfig(): Promise<PaymentConfig> {
  const res = await fetch('/api/payments/config');
  if (!res.ok) {
    throw new PaymentApiError('Unable to load payment configuration.', res.status);
  }
  return (await res.json()) as PaymentConfig;
}

export async function fetchUserEntitlements(user: User): Promise<EntitlementsResponse> {
  const res = await fetch('/api/payments/entitlements', {
    headers: await authHeaders(user),
  });
  if (!res.ok) {
    const errBody = (await res.json().catch(() => ({}))) as { error?: string };
    throw new PaymentApiError(
      errBody.error || 'Unable to check unlocked tests right now.',
      res.status
    );
  }
  return (await res.json()) as EntitlementsResponse;
}

export async function createCheckoutSession(
  user: User,
  testId: TestId
): Promise<CheckoutSessionResponse> {
  const res = await fetch('/api/payments/create-checkout-session', {
    method: 'POST',
    headers: await authHeaders(user),
    body: JSON.stringify({ testId }),
  });

  const data = (await res.json().catch(() => ({}))) as Partial<CheckoutSessionResponse> & {
    error?: string;
    alreadyUnlocked?: boolean;
    receipt?: PurchaseReceipt;
  };

  if (!res.ok) {
    throw new PaymentApiError(
      data.error || 'Could not start checkout session.',
      res.status,
      {
        alreadyUnlocked: data.alreadyUnlocked,
        receipt: data.receipt,
      }
    );
  }

  return data as CheckoutSessionResponse;
}

export async function verifyPaymentSession(
  user: User,
  sessionId: string
): Promise<{ unlocked: boolean; testId: TestId; receipt: PurchaseReceipt }> {
  const res = await fetch('/api/payments/verify-session', {
    method: 'POST',
    headers: await authHeaders(user),
    body: JSON.stringify({ sessionId }),
  });

  const data = (await res.json().catch(() => ({}))) as {
    unlocked?: boolean;
    testId?: TestId;
    receipt?: PurchaseReceipt;
    error?: string;
  };

  if (!res.ok || !data.unlocked || !data.testId || !data.receipt) {
    throw new PaymentApiError(
      data.error || 'Payment verification is still pending.',
      res.status
    );
  }

  return {
    unlocked: true,
    testId: data.testId,
    receipt: data.receipt,
  };
}

export function formatPrice(priceCents: number): string {
  return `$${(priceCents / 100).toFixed(2)}`;
}

export async function evaluateWritingWithAi(
  user: User,
  task1?: string,
  task2?: string,
  attemptId?: string,
  testId?: TestId
) {
  const res = await fetch('/api/writing/evaluate-ai', {
    method: 'POST',
    headers: await authHeaders(user),
    body: JSON.stringify({ task1, task2, attemptId, testId }),
  });
  if (!res.ok) {
    const errBody = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errBody.error || 'Failed to generate AI evaluation.');
  }
  return res.json();
}

export async function createWritingCheckoutSession(
  user: User,
  attemptId: string,
  testId: TestId
) {
  const res = await fetch('/api/payments/create-writing-checkout', {
    method: 'POST',
    headers: await authHeaders(user),
    body: JSON.stringify({ attemptId, testId }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    clientSecret?: string;
    sessionId?: string;
    priceCents?: number;
    attemptId?: string;
    error?: string;
  };
  if (!res.ok || !data.clientSecret || !data.sessionId) {
    throw new PaymentApiError(data.error || 'Could not start examiner review checkout.', res.status);
  }
  return data as { clientSecret: string; sessionId: string; priceCents: number; attemptId: string };
}

export async function verifyWritingCheckoutSession(
  user: User,
  sessionId: string,
  attemptId: string
): Promise<{
  paid: boolean;
  sessionId: string;
  attemptId: string;
  testId: TestId;
  amountCents: number;
  currency: string;
}> {
  const res = await fetch('/api/payments/verify-writing-session', {
    method: 'POST',
    headers: await authHeaders(user),
    body: JSON.stringify({ sessionId, attemptId }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    paid?: boolean;
    sessionId?: string;
    attemptId?: string;
    testId?: TestId;
    amountCents?: number;
    currency?: string;
    error?: string;
  };
  if (!res.ok || !data.paid || !data.sessionId) {
    throw new PaymentApiError(
      data.error || 'Payment verification is still pending.',
      res.status
    );
  }
  return {
    paid: true,
    sessionId: data.sessionId,
    attemptId: data.attemptId || attemptId,
    testId: data.testId || 'test2',
    amountCents: data.amountCents ?? 100,
    currency: data.currency ?? 'cad',
  };
}
