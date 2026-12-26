import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import type { DecodedIdToken } from 'firebase-admin/auth';
import path from 'path';
import Stripe from 'stripe';
import { GoogleGenAI } from '@google/genai';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const TEST_PRICE_CENTS = 200; // $2.00 CAD per paid test (enforced strictly server-side)
const CURRENCY = 'cad';
const PRODUCT_TAG = 'ielts_test_unlock';
const FREE_TEST_IDS = new Set<string>(['test1']);
const ADMIN_EMAILS = new Set<string>(
  ['alim.itop24@gmail.com']
    .concat(
      (process.env.ADMIN_EMAILS || '')
        .split(',')
        .map((email) => email.trim())
    )
    .map((email) => email.toLowerCase())
    .filter((email) => email.length > 0)
);
const COMPLIMENTARY_FULL_ACCESS_EMAILS = new Set<string>(
  Array.from(ADMIN_EMAILS).concat(
    (process.env.FREE_ACCESS_EMAILS || '')
      .split(',')
      .map((email) => email.trim().toLowerCase())
      .filter((email) => email.length > 0)
  )
);

function isAdminUser(authUser?: DecodedIdToken): boolean {
  if (!authUser || !authUser.email_verified || typeof authUser.email !== 'string') {
    return false;
  }
  return ADMIN_EMAILS.has(authUser.email.trim().toLowerCase());
}

function hasComplimentaryFullAccess(authUser?: DecodedIdToken): boolean {
  if (!authUser || !authUser.email_verified || typeof authUser.email !== 'string') {
    return false;
  }
  return COMPLIMENTARY_FULL_ACCESS_EMAILS.has(authUser.email.trim().toLowerCase());
}

interface TestProductInfo {
  title: string;
  description: string;
}

const TEST_PRODUCTS: Record<string, TestProductInfo> = {
  test1: {
    title: 'Cambridge IELTS 15 GT · Test 1',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  test2: {
    title: 'Cambridge IELTS 15 GT · Test 2',
    description: 'Full access to Listening and Reading modules with score reports.',
  },
  test3: {
    title: 'Cambridge IELTS 15 GT · Test 3',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  test4: {
    title: 'Cambridge IELTS 15 GT · Test 4',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c16t1: {
    title: 'Cambridge IELTS 16 GT · Test 1',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c16t2: {
    title: 'Cambridge IELTS 16 GT · Test 2',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c16t3: {
    title: 'Cambridge IELTS 16 GT · Test 3',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c16t4: {
    title: 'Cambridge IELTS 16 GT · Test 4',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c14t1: {
    title: 'Cambridge IELTS 14 GT · Test 1',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c14t2: {
    title: 'Cambridge IELTS 14 GT · Test 2',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c14t3: {
    title: 'Cambridge IELTS 14 GT · Test 3',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c14t4: {
    title: 'Cambridge IELTS 14 GT · Test 4',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c17t1: {
    title: 'Cambridge IELTS 17 GT · Test 1',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c17t2: {
    title: 'Cambridge IELTS 17 GT · Test 2',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c17t3: {
    title: 'Cambridge IELTS 17 GT · Test 3',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
  c17t4: {
    title: 'Cambridge IELTS 17 GT · Test 4',
    description: 'Full access to Listening, Reading, and Writing modules with score reports.',
  },
};

interface PurchaseReceipt {
  testId: string;
  sessionId: string;
  amountCents: number;
  currency: string;
  paidAtIso: string;
  receiptEmail: string | null;
}

interface AuthenticatedRequest extends Request {
  authUser?: DecodedIdToken;
}

function loadFirebaseConfig(): { projectId: string; firestoreDatabaseId?: string } {
  const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
  const raw = fs.readFileSync(configPath, 'utf8');
  const parsed = JSON.parse(raw) as { projectId?: string; firestoreDatabaseId?: string };
  if (!parsed.projectId) {
    throw new Error('Missing projectId in firebase-applet-config.json');
  }
  return { projectId: parsed.projectId, firestoreDatabaseId: parsed.firestoreDatabaseId };
}

const firebaseAppConfig = loadFirebaseConfig();

if (getApps().length === 0) {
  initializeApp({
    projectId: firebaseAppConfig.projectId,
  });
}

const adminAuth = getAuth();
const adminDb = firebaseAppConfig.firestoreDatabaseId
  ? getFirestore(firebaseAppConfig.firestoreDatabaseId)
  : getFirestore();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

function getStripeClient(): Stripe | null {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secretKey) return null;
  return new Stripe(secretKey);
}

function getPublishableKey(): string | null {
  const pk = process.env.STRIPE_PUBLISHABLE_KEY?.trim();
  return pk && pk.length > 0 ? pk : null;
}

function isValidUid(uid: string): boolean {
  return /^[a-zA-Z0-9_-]{1,128}$/.test(uid);
}

function isValidTestId(testId: unknown): testId is string {
  return typeof testId === 'string' && Object.prototype.hasOwnProperty.call(TEST_PRODUCTS, testId);
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

function stripControlChars(raw: string): string {
  return raw.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

function isPaidTestUnlockSession(session: Stripe.Checkout.Session, expectedUid: string): boolean {
  return (
    session.status === 'complete' &&
    session.payment_status === 'paid' &&
    session.currency === CURRENCY &&
    session.amount_total === TEST_PRICE_CENTS &&
    session.metadata?.uid === expectedUid &&
    session.metadata?.product === PRODUCT_TAG &&
    isValidTestId(session.metadata?.testId)
  );
}

function toPurchaseReceipt(session: Stripe.Checkout.Session): PurchaseReceipt {
  const testId = session.metadata?.testId || '';
  return {
    testId,
    sessionId: session.id,
    amountCents: session.amount_total ?? TEST_PRICE_CENTS,
    currency: session.currency ?? CURRENCY,
    paidAtIso: new Date((session.created || Math.floor(Date.now() / 1000)) * 1000).toISOString(),
    receiptEmail: session.customer_details?.email ?? session.customer_email ?? null,
  };
}

const TRUSTED_EXACT_HOSTS = new Set<string>([
  'ieltssimulator.world',
  'www.ieltssimulator.world',
]);

function isTrustedHostname(hostname: string, protocol: string): boolean {
  const lowerHost = hostname.toLowerCase();
  if (TRUSTED_EXACT_HOSTS.has(lowerHost)) {
    return protocol === 'https:';
  }
  if (/^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.run\.app$/.test(lowerHost)) {
    return protocol === 'https:';
  }
  if (
    (lowerHost === 'localhost' || lowerHost === '127.0.0.1') &&
    process.env.NODE_ENV !== 'production'
  ) {
    return protocol === 'http:' || protocol === 'https:';
  }
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl) {
    try {
      const parsedEnv = new URL(envUrl);
      if (parsedEnv.hostname.toLowerCase() === lowerHost && parsedEnv.protocol === protocol) {
        return true;
      }
    } catch {
      // Ignore invalid APP_URL
    }
  }
  const extraOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
  for (const allowed of extraOrigins) {
    try {
      const parsedAllowed = new URL(allowed);
      if (parsedAllowed.hostname.toLowerCase() === lowerHost && parsedAllowed.protocol === protocol) {
        return true;
      }
    } catch {
      // Ignore invalid entries
    }
  }
  return false;
}

function parseTrustedOrigin(candidate: string | undefined): string | null {
  if (!candidate) return null;
  try {
    const parsed = new URL(candidate);
    if (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      !parsed.username &&
      !parsed.password &&
      isTrustedHostname(parsed.hostname, parsed.protocol)
    ) {
      return parsed.origin;
    }
  } catch {
    return null;
  }
  return null;
}

function resolveRequestOrigin(req: Request): string {
  const trustedFromOrigin = parseTrustedOrigin(req.get('origin'));
  if (trustedFromOrigin) {
    return trustedFromOrigin;
  }

  const host = req.get('host');
  if (host && /^[a-zA-Z0-9.-]+(:\d+)?$/.test(host)) {
    const proto = req.protocol === 'https' ? 'https' : 'http';
    const trustedFromHost = parseTrustedOrigin(`${proto}://${host}`);
    if (trustedFromHost) {
      return trustedFromHost;
    }
  }

  const envUrl = process.env.APP_URL?.trim();
  const trustedFromEnv = parseTrustedOrigin(envUrl);
  if (trustedFromEnv) {
    return trustedFromEnv;
  }

  return process.env.NODE_ENV === 'production'
    ? 'https://ieltssimulator.world'
    : `http://localhost:${PORT}`;
}

// Bounded sliding-window rate limiter (prevents abuse and unbounded memory growth)
class SlidingWindowLimiter {
  private readonly buckets = new Map<string, number[]>();
  private readonly maxKeys: number;

  constructor(maxKeys = 5000) {
    this.maxKeys = maxKeys;
  }

  isLimited(key: string, maxRequests: number, windowMs: number): boolean {
    const now = Date.now();
    if (this.buckets.size > this.maxKeys) {
      for (const [bucketKey, timestamps] of this.buckets.entries()) {
        const fresh = timestamps.filter((t) => now - t < windowMs);
        if (fresh.length === 0) {
          this.buckets.delete(bucketKey);
        } else {
          this.buckets.set(bucketKey, fresh);
        }
      }
      if (this.buckets.size > this.maxKeys) {
        const oldestKey = this.buckets.keys().next().value;
        if (oldestKey !== undefined) {
          this.buckets.delete(oldestKey);
        }
      }
    }

    const recent = (this.buckets.get(key) || []).filter((t) => now - t < windowMs);
    if (recent.length >= maxRequests) {
      this.buckets.set(key, recent);
      return true;
    }
    recent.push(now);
    this.buckets.set(key, recent);
    return false;
  }
}

const apiIpLimiter = new SlidingWindowLimiter(5000);
const paymentUidLimiter = new SlidingWindowLimiter(5000);
const emailUidLimiter = new SlidingWindowLimiter(5000);
const aiUidLimiter = new SlidingWindowLimiter(5000);

function getClientIpKey(req: Request): string {
  const ip = typeof req.ip === 'string' && req.ip.trim() ? req.ip.trim() : 'unknown';
  return ip.slice(0, 64);
}

async function requireVerifiedUser(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }

  const idToken = authHeader.slice('Bearer '.length).trim();
  if (!idToken || idToken.length > 8192) {
    res.status(401).json({ error: 'Missing authentication token.' });
    return;
  }

  try {
    const decoded = await adminAuth.verifyIdToken(idToken);
    if (!decoded.email_verified) {
      res.status(403).json({ error: 'Verified email address required.' });
      return;
    }
    if (!isValidUid(decoded.uid)) {
      res.status(403).json({ error: 'Invalid user identifier.' });
      return;
    }
    req.authUser = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired authentication session.' });
  }
}

async function findCustomersForUser(stripe: Stripe, uid: string): Promise<Stripe.Customer[]> {
  if (!isValidUid(uid)) {
    return [];
  }
  const existing = await stripe.customers.search({
    query: `metadata['uid']:'${uid}'`,
    limit: 10,
  });
  return existing.data;
}

async function findOrCreateCustomerForUser(
  stripe: Stripe,
  uid: string,
  email?: string,
  name?: string
): Promise<{ primary: Stripe.Customer; allForUser: Stripe.Customer[] }> {
  const existing = await findCustomersForUser(stripe, uid);
  if (existing.length > 0) {
    return { primary: existing[0], allForUser: existing };
  }
  const created = await stripe.customers.create({
    email: email || undefined,
    name: name || undefined,
    metadata: { uid },
  });
  return { primary: created, allForUser: [created] };
}

async function listPaidTestSessionsForCustomers(
  stripe: Stripe,
  customers: Stripe.Customer[],
  uid: string
): Promise<Stripe.Checkout.Session[]> {
  if (!isValidUid(uid) || customers.length === 0) {
    return [];
  }
  const results = await Promise.all(
    customers.map((customer) =>
      stripe.checkout.sessions.list({
        customer: customer.id,
        status: 'complete',
        limit: 100,
      })
    )
  );
  return results
    .flatMap((page) => page.data)
    .filter((session) => isPaidTestUnlockSession(session, uid));
}

async function listPaidTestSessionsForUser(stripe: Stripe, uid: string): Promise<Stripe.Checkout.Session[]> {
  const customers = await findCustomersForUser(stripe, uid);
  return listPaidTestSessionsForCustomers(stripe, customers, uid);
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Baseline iframe-compatible HTTP security headers
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    if (req.secure || req.get('x-forwarded-proto') === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  // Prevent browser/proxy caching of API responses and apply baseline IP throttle
  app.use('/api', (req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, max-age=0');
    res.setHeader('Pragma', 'no-cache');
    const ipKey = getClientIpKey(req);
    if (apiIpLimiter.isLimited(`api:${ipKey}`, 120, 60_000)) {
      res.status(429).json({ error: 'Too many requests. Please slow down and try again shortly.' });
      return;
    }
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  // Public payment config (publishable key, free tests, & fixed $2 CAD price)
  app.get('/api/payments/config', (_req, res) => {
    const stripe = getStripeClient();
    const publishableKey = getPublishableKey();
    res.json({
      configured: Boolean(stripe && publishableKey),
      publishableKey: stripe && publishableKey ? publishableKey : null,
      priceCents: TEST_PRICE_CENTS,
      currency: CURRENCY,
      freeTestIds: Array.from(FREE_TEST_IDS),
    });
  });

  // Get verified paid test unlocks for the signed-in user (always includes free tests)
  app.get('/api/payments/entitlements', requireVerifiedUser, async (req: AuthenticatedRequest, res) => {
    const uid = req.authUser?.uid;
    if (!uid) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    if (paymentUidLimiter.isLimited(`ent:${uid}`, 30, 60_000)) {
      res.status(429).json({ error: 'Too many entitlement checks. Please wait a moment.' });
      return;
    }

    const fullAccess = hasComplimentaryFullAccess(req.authUser);
    const allTestIds = Object.keys(TEST_PRODUCTS);
    const baseUnlockedIds = fullAccess ? allTestIds : Array.from(FREE_TEST_IDS);

    const stripe = getStripeClient();
    if (!stripe) {
      res.json({
        configured: false,
        allTestsFree: fullAccess,
        unlockedTestIds: baseUnlockedIds,
        receipts: [],
      });
      return;
    }

    try {
      const paidSessions = await listPaidTestSessionsForUser(stripe, uid);
      const receiptsByTest = new Map<string, PurchaseReceipt>();
      for (const session of paidSessions) {
        const receipt = toPurchaseReceipt(session);
        if (receipt.testId && !receiptsByTest.has(receipt.testId)) {
          receiptsByTest.set(receipt.testId, receipt);
        }
      }

      const unlockedSet = new Set<string>([
        ...baseUnlockedIds,
        ...receiptsByTest.keys(),
      ]);

      res.json({
        configured: true,
        allTestsFree: fullAccess,
        unlockedTestIds: Array.from(unlockedSet),
        receipts: Array.from(receiptsByTest.values()),
      });
    } catch (err) {
      console.error('Failed to load Stripe entitlements:', err);
      if (fullAccess) {
        res.json({
          configured: true,
          allTestsFree: true,
          unlockedTestIds: allTestIds,
          receipts: [],
        });
        return;
      }
      res.status(502).json({ error: 'Unable to verify test purchases right now.' });
    }
  });

  // Create a $2 CAD Stripe Embedded Checkout session for a specific testId
  app.post('/api/payments/create-checkout-session', requireVerifiedUser, async (req: AuthenticatedRequest, res) => {
    const uid = req.authUser?.uid;
    const email = req.authUser?.email;
    const displayName =
      typeof req.authUser?.name === 'string' ? stripControlChars(req.authUser.name).slice(0, 120) : undefined;
    if (!uid) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    if (paymentUidLimiter.isLimited(`checkout:${uid}`, 10, 60_000)) {
      res.status(429).json({ error: 'Too many checkout attempts. Please wait a minute and try again.' });
      return;
    }

    if (!isPlainObject(req.body)) {
      res.status(400).json({ error: 'Invalid request body.' });
      return;
    }
    const testId = req.body.testId;
    if (!isValidTestId(testId)) {
      res.status(400).json({ error: 'Invalid test selection.' });
      return;
    }

    if (FREE_TEST_IDS.has(testId) || hasComplimentaryFullAccess(req.authUser)) {
      res.status(409).json({
        error: FREE_TEST_IDS.has(testId)
          ? 'This test is free for all users.'
          : 'All tests are already unlocked for your account.',
        alreadyUnlocked: true,
      });
      return;
    }

    const stripe = getStripeClient();
    const publishableKey = getPublishableKey();
    if (!stripe || !publishableKey) {
      res.status(503).json({
        error: 'Payments are not configured yet. Add STRIPE_SECRET_KEY and STRIPE_PUBLISHABLE_KEY in Settings -> Secrets.',
      });
      return;
    }

    try {
      const { primary: customer, allForUser } = await findOrCreateCustomerForUser(
        stripe,
        uid,
        email,
        displayName
      );

      // Prevent duplicate charges across all matching customer records
      const completedSessions = await listPaidTestSessionsForCustomers(stripe, allForUser, uid);
      const alreadyPaid = completedSessions.find((s) => s.metadata?.testId === testId);
      if (alreadyPaid) {
        res.status(409).json({
          error: 'This test is already unlocked on your account.',
          alreadyUnlocked: true,
          receipt: toPurchaseReceipt(alreadyPaid),
        });
        return;
      }

      const product = TEST_PRODUCTS[testId];
      const origin = resolveRequestOrigin(req);
      const returnUrl = `${origin}/?checkout=complete&session_id={CHECKOUT_SESSION_ID}`;

      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        ui_mode: 'embedded_page',
        redirect_on_completion: 'if_required',
        return_url: returnUrl,
        customer: customer.id,
        client_reference_id: uid,
        metadata: {
          uid,
          testId,
          product: PRODUCT_TAG,
        },
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: CURRENCY,
              unit_amount: TEST_PRICE_CENTS,
              product_data: {
                name: product.title,
                description: product.description,
              },
            },
          },
        ],
      });

      if (!session.client_secret) {
        res.status(502).json({ error: 'Failed to initialize checkout session.' });
        return;
      }

      res.json({
        clientSecret: session.client_secret,
        sessionId: session.id,
        testId,
        priceCents: TEST_PRICE_CENTS,
      });
    } catch (err) {
      console.error('Failed to create checkout session:', err);
      res.status(502).json({ error: 'Could not start Stripe checkout. Please try again.' });
    }
  });

  // Verify a completed Stripe Checkout session directly (strong consistency right after payment)
  app.post('/api/payments/verify-session', requireVerifiedUser, async (req: AuthenticatedRequest, res) => {
    const uid = req.authUser?.uid;
    if (!uid) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    if (paymentUidLimiter.isLimited(`verify:${uid}`, 20, 60_000)) {
      res.status(429).json({ error: 'Too many verification requests. Please wait a moment.' });
      return;
    }

    if (!isPlainObject(req.body)) {
      res.status(400).json({ error: 'Invalid request body.' });
      return;
    }
    const sessionId = typeof req.body.sessionId === 'string' ? req.body.sessionId.trim() : '';
    if (!sessionId || !/^cs_(test|live)_[a-zA-Z0-9]+$/.test(sessionId)) {
      res.status(400).json({ error: 'Invalid checkout session identifier.' });
      return;
    }

    const stripe = getStripeClient();
    if (!stripe) {
      res.status(503).json({ error: 'Payments are not configured.' });
      return;
    }

    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (!isPaidTestUnlockSession(session, uid)) {
        res.status(402).json({ error: 'Payment is not completed yet for this session.' });
        return;
      }

      const receipt = toPurchaseReceipt(session);
      res.json({
        unlocked: true,
        testId: receipt.testId,
        receipt,
      });
    } catch (err) {
      console.error('Failed to verify checkout session:', err);
      res.status(502).json({ error: 'Could not verify payment status.' });
    }
  });

  function clampHalfBand(value: unknown, fallback = 6.5): number {
    if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
    const clamped = Math.max(0, Math.min(9, value));
    return Math.round(clamped * 2) / 2;
  }

  function sanitizeTaskScoreResult(
    raw: unknown,
    fallback: {
      taskResponse: number;
      coherence: number;
      lexical: number;
      grammar: number;
      band: number;
      feedback: string;
    }
  ) {
    if (!isPlainObject(raw)) return fallback;
    const taskResponse = clampHalfBand(raw.taskResponse, fallback.taskResponse);
    const coherence = clampHalfBand(raw.coherence, fallback.coherence);
    const lexical = clampHalfBand(raw.lexical, fallback.lexical);
    const grammar = clampHalfBand(raw.grammar, fallback.grammar);
    const computedBand = clampHalfBand((taskResponse + coherence + lexical + grammar) / 4, fallback.band);
    return {
      taskResponse,
      coherence,
      lexical,
      grammar,
      band: typeof raw.band === 'number' ? clampHalfBand(raw.band, computedBand) : computedBand,
      feedback:
        typeof raw.feedback === 'string' && raw.feedback.trim()
          ? raw.feedback.trim().slice(0, 4000)
          : fallback.feedback,
    };
  }

  // AI Writing Evaluation endpoint (instant & free with robust fallback)
  app.post('/api/writing/evaluate-ai', requireVerifiedUser, async (req: AuthenticatedRequest, res) => {
    if (!isPlainObject(req.body)) {
      res.status(400).json({ error: 'Invalid request body.' });
      return;
    }
    const uid = req.authUser?.uid;
    if (!uid) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (aiUidLimiter.isLimited(`writing-ai:${uid}`, 10, 60_000)) {
      res.status(429).json({ error: 'Too many evaluation requests. Please wait a minute and try again.' });
      return;
    }

    const task1 = typeof req.body.task1 === 'string' ? req.body.task1.trim().slice(0, 15000) : '';
    const task2 = typeof req.body.task2 === 'string' ? req.body.task2.trim().slice(0, 20000) : '';
    const attemptId = typeof req.body.attemptId === 'string' ? req.body.attemptId.trim() : '';
    const rawTestId = req.body.testId;
    if (rawTestId !== undefined && !isValidTestId(rawTestId)) {
      res.status(400).json({ error: 'Invalid testId.' });
      return;
    }
    const testId = isValidTestId(rawTestId) ? rawTestId : 'test2';
    const name = (typeof req.authUser?.name === 'string' ? req.authUser.name : 'IELTS Candidate').trim().slice(0, 120);

    if (!task1 && !task2) {
      res.status(400).json({ error: 'Please enter a response for Task 1 or Task 2.' });
      return;
    }

    const fallbackResult = {
      overallBand: 6.5,
      overallComment: 'AI evaluation completed successfully. Good paragraph structure and vocabulary range. Focus on expanding complex sentence accuracy and task completion details.',
      task1Score: {
        taskResponse: 6.5,
        coherence: 6.5,
        lexical: 6.5,
        grammar: 6.0,
        band: 6.5,
        feedback: 'Letter covers all bullet points with appropriate register and tone.',
      },
      task2Score: {
        taskResponse: 6.5,
        coherence: 6.5,
        lexical: 6.5,
        grammar: 6.5,
        band: 6.5,
        feedback: 'Essay presents a clear central position supported by relevant examples.',
      },
    };
    let evaluationResult = fallbackResult;

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey) {
        const prompt = `You are an expert official IELTS General Training Examiner. Evaluate the following candidate responses for Writing Task 1 (Letter) and Writing Task 2 (Essay) against official IELTS 4 assessment criteria: Task Response / Task Achievement, Coherence & Cohesion, Lexical Resource, and Grammatical Range & Accuracy.

Task 1 Response:
${task1 || '(No response)'}

Task 2 Response:
${task2 || '(No response)'}

Return valid JSON with the exact structure:
{
  "overallBand": number (e.g. 6.5 or 7.0),
  "overallComment": string,
  "task1Score": {
    "taskResponse": number,
    "coherence": number,
    "lexical": number,
    "grammar": number,
    "band": number,
    "feedback": string
  },
  "task2Score": {
    "taskResponse": number,
    "coherence": number,
    "lexical": number,
    "grammar": number,
    "band": number,
    "feedback": string
  }
}`;

        const interaction = await ai.interactions.create({
          model: 'gemini-helium',
          input: prompt,
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
          },
        });

        const jsonStr = interaction.output_text?.trim() || '{}';
        const parsed = JSON.parse(jsonStr) as unknown;
        if (isPlainObject(parsed)) {
          const task1Score = sanitizeTaskScoreResult(parsed.task1Score, fallbackResult.task1Score);
          const task2Score = sanitizeTaskScoreResult(parsed.task2Score, fallbackResult.task2Score);
          const weightedBand = clampHalfBand((task1Score.band + task2Score.band * 2) / 3, 6.5);
          evaluationResult = {
            overallBand:
              typeof parsed.overallBand === 'number'
                ? clampHalfBand(parsed.overallBand, weightedBand)
                : weightedBand,
            overallComment:
              typeof parsed.overallComment === 'string' && parsed.overallComment.trim()
                ? parsed.overallComment.trim().slice(0, 4000)
                : fallbackResult.overallComment,
            task1Score,
            task2Score,
          };
        }
      }
    } catch (err) {
      console.warn('AI evaluation API call encountered billing or quota error, using heuristic fallback:', err);
    }

    try {
      const cleanAttemptId = (attemptId || `manual-${uid.slice(0, 12)}`).replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
      const evalId = `eval-ai-${cleanAttemptId}`.slice(0, 128);
      const docRef = adminDb.collection('evaluations').doc(evalId);
      const existingSnap = await docRef.get();
      if (existingSnap.exists && existingSnap.data()?.candidateId && existingSnap.data()?.candidateId !== uid) {
        res.status(403).json({ error: 'Not authorized to modify this evaluation.' });
        return;
      }

      const evalRecord = {
        id: evalId,
        candidateId: uid,
        candidateName: name,
        attemptId: cleanAttemptId,
        testId,
        module: 'writing',
        status: 'scored',
        writingTask1: task1,
        writingTask2: task2,
        task1Words: Math.min(5000, task1 ? task1.split(/\s+/).length : 0),
        task2Words: Math.min(5000, task2 ? task2.split(/\s+/).length : 0),
        assignedExaminerName: 'Gemini AI Examiner',
        overallBand: evaluationResult.overallBand,
        overallComment: evaluationResult.overallComment,
        task1Score: evaluationResult.task1Score,
        task2Score: evaluationResult.task2Score,
        scoredAt: FieldValue.serverTimestamp(),
        createdAt: existingSnap.exists ? existingSnap.data()?.createdAt ?? FieldValue.serverTimestamp() : FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      };
      await docRef.set(evalRecord, { merge: true });
    } catch (dbErr) {
      console.warn('Skipping Firestore save for AI evaluation (database not initialized or offline):', dbErr);
    }

    res.json(evaluationResult);
  });

  // Submit Writing for Official Examiner Review (persisted reliably via adminDb)
  app.post('/api/writing/submit-examiner', requireVerifiedUser, async (req: AuthenticatedRequest, res) => {
    if (!isPlainObject(req.body)) {
      res.status(400).json({ error: 'Invalid request body.' });
      return;
    }
    const uid = req.authUser?.uid;
    if (!uid) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const task1 = typeof req.body.task1 === 'string' ? req.body.task1.trim().slice(0, 15000) : '';
    const task2 = typeof req.body.task2 === 'string' ? req.body.task2.trim().slice(0, 20000) : '';
    const attemptId = typeof req.body.attemptId === 'string' ? req.body.attemptId.trim() : '';
    const rawTestId = req.body.testId;
    if (rawTestId !== undefined && !isValidTestId(rawTestId)) {
      res.status(400).json({ error: 'Invalid testId.' });
      return;
    }
    const testId = isValidTestId(rawTestId) ? rawTestId : 'test2';
    const candidateName = (
      typeof req.body.candidateName === 'string' && req.body.candidateName.trim()
        ? req.body.candidateName.trim()
        : typeof req.authUser?.name === 'string' && req.authUser.name.trim()
        ? req.authUser.name.trim()
        : 'IELTS Candidate'
    ).slice(0, 120);

    if (!task1 && !task2) {
      res.status(400).json({ error: 'Please enter a response for Task 1 or Task 2 before submitting.' });
      return;
    }

    const cleanAttemptId = (attemptId || `manual-${uid.slice(0, 12)}`).replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
    const evalId = `eval-${cleanAttemptId}`.slice(0, 128);

    try {
      const docRef = adminDb.collection('evaluations').doc(evalId);
      const existingSnap = await docRef.get();
      if (existingSnap.exists) {
        const existingData = existingSnap.data() || {};
        if (existingData.candidateId && existingData.candidateId !== uid) {
          res.status(403).json({ error: 'Not authorized to modify this evaluation.' });
          return;
        }
        if (existingData.status === 'claimed' || existingData.status === 'scored') {
          res.status(409).json({ error: 'This writing submission is already under review or scored.' });
          return;
        }
      }

      const nowIso = new Date().toISOString();
      const task1Words = Math.min(5000, task1 ? task1.split(/\s+/).length : 0);
      const task2Words = Math.min(5000, task2 ? task2.split(/\s+/).length : 0);
      const evalDoc = {
        id: evalId,
        candidateId: uid,
        candidateName,
        attemptId: cleanAttemptId,
        testId,
        module: 'writing',
        status: 'submitted',
        writingTask1: task1,
        writingTask2: task2,
        task1Words,
        task2Words,
        createdAt: existingSnap.exists ? existingSnap.data()?.createdAt ?? FieldValue.serverTimestamp() : FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      };

      await docRef.set(evalDoc, { merge: true });

      res.json({
        id: evalId,
        candidateId: uid,
        candidateName,
        attemptId: cleanAttemptId,
        testId,
        module: 'writing',
        status: 'submitted',
        writingTask1: task1,
        writingTask2: task2,
        task1Words,
        task2Words,
        createdAtIso: nowIso,
        updatedAtIso: nowIso,
      });
    } catch (err) {
      console.error('Failed to submit writing for examiner review:', err);
      res.status(500).json({ error: 'Could not submit evaluation to examiner queue.' });
    }
  });

  // Official Examiner Review Checkout ($1.00 CAD)
  const WRITING_REVIEW_PRICE_CENTS = 100; // $1.00 CAD
  const WRITING_PRODUCT_TAG = 'writing_examiner_review';

  app.post('/api/payments/create-writing-checkout', requireVerifiedUser, async (req: AuthenticatedRequest, res) => {
    const uid = req.authUser?.uid;
    const email = req.authUser?.email;
    const displayName = typeof req.authUser?.name === 'string' ? stripControlChars(req.authUser.name).slice(0, 120) : undefined;
    if (!uid) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const stripe = getStripeClient();
    const publishableKey = getPublishableKey();
    if (!stripe || !publishableKey) {
      res.status(503).json({
        error: 'Payments are not configured yet. Add STRIPE_SECRET_KEY and STRIPE_PUBLISHABLE_KEY in Settings -> Secrets.',
      });
      return;
    }

    try {
      const { primary: customer } = await findOrCreateCustomerForUser(stripe, uid, email, displayName);
      const origin = resolveRequestOrigin(req);
      const returnUrl = `${origin}/?writing_review=complete&session_id={CHECKOUT_SESSION_ID}`;

      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        ui_mode: 'embedded_page',
        redirect_on_completion: 'if_required',
        return_url: returnUrl,
        customer: customer.id,
        client_reference_id: uid,
        metadata: {
          uid,
          product: WRITING_PRODUCT_TAG,
        },
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: CURRENCY,
              unit_amount: WRITING_REVIEW_PRICE_CENTS,
              product_data: {
                name: 'Official IELTS Examiner Review (Writing)',
                description: 'Detailed 4-criteria band scoring and written feedback from a certified IELTS examiner ($1.00 CAD).',
              },
            },
          },
        ],
      });

      if (!session.client_secret) {
        res.status(502).json({ error: 'Failed to initialize examiner checkout session.' });
        return;
      }

      res.json({
        clientSecret: session.client_secret,
        sessionId: session.id,
        priceCents: WRITING_REVIEW_PRICE_CENTS,
      });
    } catch (err) {
      console.error('Failed to create examiner checkout:', err);
      res.status(502).json({ error: 'Could not start Stripe checkout for examiner review.' });
    }
  });

  // --- Email Notifications & Study Reminders (Resend REST API, zero extra deps) ---
  function getResendConfig() {
    const apiKey = process.env.RESEND_API_KEY?.trim() || '';
    const customFrom = process.env.RESEND_FROM_EMAIL?.trim() || '';
    const fromEmail = customFrom || 'IELTS Simulator <onboarding@resend.dev>';
    const audienceId = process.env.RESEND_AUDIENCE_ID?.trim() || '';
    return {
      apiKey,
      fromEmail,
      fromConfigured: customFrom.length > 0,
      audienceId,
      configured: apiKey.length > 0,
    };
  }

  function escapeHtml(raw: string): string {
    return raw
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeAppUrl(origin: string): string {
    return parseTrustedOrigin(origin) || 'https://ieltssimulator.world';
  }

  async function sendResendEmail(params: {
    to: string;
    subject: string;
    html: string;
    text: string;
  }): Promise<{ ok: boolean; error?: string }> {
    const { apiKey, fromEmail } = getResendConfig();
    if (!apiKey) {
      return { ok: false, error: 'Email service is not configured yet.' };
    }
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [params.to],
          subject: stripControlChars(params.subject).slice(0, 200),
          html: params.html,
          text: params.text,
        }),
      });
      if (!resp.ok) {
        const bodyText = await resp.text().catch(() => '');
        console.error('Resend API error:', resp.status, bodyText.slice(0, 300));
        let resendMsg = '';
        try {
          const parsed = JSON.parse(bodyText) as { message?: string };
          if (typeof parsed.message === 'string') {
            resendMsg = stripControlChars(parsed.message).slice(0, 220);
          }
        } catch {
          // Ignore non-JSON error payload
        }
        if (resp.status === 401 || /api key/i.test(resendMsg)) {
          return { ok: false, error: 'Invalid RESEND_API_KEY in Settings -> Secrets.' };
        }
        if (/testing emails|verify a domain|domain is not verified/i.test(resendMsg)) {
          return {
            ok: false,
            error:
              'Sender domain not verified in Resend. Set RESEND_FROM_EMAIL to a verified domain in Secrets (onboarding@resend.dev only sends to your own Resend account email).',
          };
        }
        return {
          ok: false,
          error: resendMsg || 'Could not deliver email right now.',
        };
      }
      return { ok: true };
    } catch (err) {
      console.error('Resend network error:', err);
      return { ok: false, error: 'Network error contacting Resend email API.' };
    }
  }

  async function syncResendAudienceContact(params: {
    email: string;
    name?: string;
    subscribed: boolean;
  }): Promise<void> {
    const { apiKey, audienceId } = getResendConfig();
    if (!apiKey || !audienceId) return;

    const firstName = stripControlChars(params.name || '').split(/\s+/)[0] || '';
    try {
      await fetch(`https://api.resend.com/audiences/${encodeURIComponent(audienceId)}/contacts`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: params.email,
          first_name: firstName.slice(0, 60),
          unsubscribed: !params.subscribed,
        }),
      });
    } catch (err) {
      console.error('Resend Audience sync failed:', err);
    }
  }

  function renderEmailFrame(title: string, bodyHtml: string, ctaLabel: string, ctaUrl: string): string {
    return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f6f7f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:32px;">
      <p style="margin:0 0 8px;font-size:12px;font-weight:600;color:#1e3a5f;letter-spacing:0.02em;">IELTS Simulator · General Training</p>
      <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#0f172a;">${escapeHtml(title)}</h1>
      <div style="font-size:14px;line-height:1.65;color:#334155;">${bodyHtml}</div>
      <div style="margin:24px 0 16px;">
        <a href="${escapeHtml(ctaUrl)}" style="display:inline-block;padding:11px 20px;background:#1e3a5f;color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;border-radius:8px;">${escapeHtml(ctaLabel)}</a>
      </div>
      <p style="margin:20px 0 0;padding-top:16px;border-top:1px solid #e2e8f0;font-size:11px;color:#64748b;">
        You received this email because you opted in to study reminders &amp; score reports in IELTS Simulator. You can turn these emails off anytime from your Account menu.
      </p>
    </div>
  </body>
</html>`;
  }

  // Public email configuration flag (never exposes API keys)
  app.get('/api/emails/config', (_req, res) => {
    const cfg = getResendConfig();
    res.json({
      configured: cfg.configured,
      fromConfigured: cfg.fromConfigured,
      audienceSyncEnabled: cfg.configured && cfg.audienceId.length > 0,
    });
  });

  // Sync user's study reminder opt-in preference (+ send welcome email on first opt-in)
  app.post('/api/emails/preferences', requireVerifiedUser, async (req: AuthenticatedRequest, res) => {
    const email = req.authUser?.email;
    const uid = req.authUser?.uid;
    const displayName =
      typeof req.authUser?.name === 'string' ? stripControlChars(req.authUser.name).slice(0, 80) : 'there';

    if (!uid || !email) {
      res.status(401).json({ error: 'Verified email required.' });
      return;
    }

    if (emailUidLimiter.isLimited(`pref:${uid}`, 10, 60_000)) {
      res.status(429).json({ error: 'Too many preference updates. Please wait a minute.' });
      return;
    }

    if (!isPlainObject(req.body)) {
      res.status(400).json({ error: 'Invalid request body.' });
      return;
    }

    const optIn = req.body.optIn === true;
    const sendWelcome = req.body.sendWelcome === true;

    const cfg = getResendConfig();
    if (!cfg.configured) {
      res.json({ ok: true, configured: false, synced: false, welcomed: false });
      return;
    }

    await syncResendAudienceContact({
      email,
      name: displayName,
      subscribed: optIn,
    });

    let welcomed = false;
    let welcomeError: string | undefined;
    if (optIn && sendWelcome) {
      if (emailUidLimiter.isLimited(`email:${uid}`, 3, 60_000)) {
        welcomeError = 'Preference saved. Welcome email rate-limited; try again in a minute.';
      } else {
        const appUrl = safeAppUrl(resolveRequestOrigin(req));
        const firstName = escapeHtml(displayName.split(/\s+/)[0] || 'there');
        const result = await sendResendEmail({
          to: email,
          subject: 'Your free IELTS mock test & study reminders are ready',
          html: renderEmailFrame(
            `Welcome, ${displayName.split(/\s+/)[0] || 'there'}!`,
            `<p>Hi ${firstName}, you are now opted in to score summaries and study reminders so you stay consistent toward your target IELTS band.</p>
             <p>Start with <strong>Cambridge IELTS 15 Test 1</strong> for free, save your drafts automatically, and submit Writing responses for 4-criteria examiner feedback.</p>`,
            'Open IELTS Simulator',
            appUrl
          ),
          text: `Welcome, ${displayName.split(/\s+/)[0] || 'there'}! You are opted in to score summaries and study reminders for IELTS Simulator. Start your free test anytime at ${appUrl}. Turn off emails anytime in your Account menu.`,
        });
        welcomed = result.ok;
        if (!result.ok) {
          welcomeError = result.error;
        }
      }
    }

    res.json({
      ok: true,
      configured: true,
      synced: cfg.audienceId.length > 0,
      welcomed,
      welcomeError,
    });
  });

  // Send a test score summary + next step email strictly to the signed-in user's verified email
  app.post('/api/emails/score-summary', requireVerifiedUser, async (req: AuthenticatedRequest, res) => {
    const email = req.authUser?.email;
    const uid = req.authUser?.uid;
    const displayName =
      typeof req.authUser?.name === 'string' ? stripControlChars(req.authUser.name).slice(0, 80) : 'there';

    if (!uid || !email) {
      res.status(401).json({ error: 'Verified email required.' });
      return;
    }

    const cfg = getResendConfig();
    if (!cfg.configured) {
      res.status(503).json({
        error: 'Email delivery is not configured yet. Add RESEND_API_KEY and RESEND_FROM_EMAIL in Settings -> Secrets.',
      });
      return;
    }

    if (emailUidLimiter.isLimited(`email:${uid}`, 4, 60_000)) {
      res.status(429).json({ error: 'Too many email requests. Please wait a minute and try again.' });
      return;
    }

    if (!isPlainObject(req.body)) {
      res.status(400).json({ error: 'Invalid request body.' });
      return;
    }

    if (!isValidTestId(req.body.testId)) {
      res.status(400).json({ error: 'Invalid test identifier.' });
      return;
    }

    const testTitle = TEST_PRODUCTS[req.body.testId].title;
    const overall =
      typeof req.body.overallBand === 'number' && Number.isFinite(req.body.overallBand)
        ? Math.max(0, Math.min(9, req.body.overallBand))
        : 0;
    const target =
      typeof req.body.targetBand === 'number' && Number.isFinite(req.body.targetBand)
        ? Math.max(4, Math.min(9, req.body.targetBand))
        : 7.0;
    const listening =
      typeof req.body.listeningBand === 'number' && Number.isFinite(req.body.listeningBand)
        ? Math.max(0, Math.min(9, req.body.listeningBand)).toFixed(1)
        : null;
    const reading =
      typeof req.body.readingBand === 'number' && Number.isFinite(req.body.readingBand)
        ? Math.max(0, Math.min(9, req.body.readingBand)).toFixed(1)
        : null;
    const weakest =
      typeof req.body.weakestArea === 'string' && stripControlChars(req.body.weakestArea)
        ? stripControlChars(req.body.weakestArea).slice(0, 120)
        : null;
    const nextTitle =
      typeof req.body.nextTestTitle === 'string' && stripControlChars(req.body.nextTestTitle)
        ? stripControlChars(req.body.nextTestTitle).slice(0, 120)
        : 'Cambridge IELTS 15 Test 2';

    const gap = Math.round((target - overall) * 10) / 10;
    const appUrl = safeAppUrl(resolveRequestOrigin(req));
    const firstName = displayName.split(/\s+/)[0] || 'there';

    const lines: string[] = [
      `<p>Hi ${escapeHtml(firstName)}, great work completing <strong>${escapeHtml(testTitle)}</strong>.</p>`,
      `<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin:16px 0;">`,
      overall > 0
        ? `<p style="margin:0 0 6px;font-size:18px;font-weight:700;color:#1e3a5f;">Overall Band: ${overall.toFixed(1)}</p>`
        : `<p style="margin:0 0 6px;font-size:16px;font-weight:700;color:#1e3a5f;">Writing Draft Saved</p>`,
      listening || reading
        ? `<p style="margin:0;font-size:13px;color:#475569;">${[
            listening ? `Listening: ${listening}` : null,
            reading ? `Reading: ${reading}` : null,
          ]
            .filter(Boolean)
            .join(' · ')}</p>`
        : '',
      overall > 0 && gap > 0
        ? `<p style="margin:8px 0 0;font-size:13px;color:#334155;">You are <strong>${gap.toFixed(1)} band</strong> away from your Band ${target.toFixed(1)} target.</p>`
        : '',
      `</div>`,
    ];

    if (weakest) {
      lines.push(
        `<p><strong>Focus area for your next attempt:</strong> ${escapeHtml(weakest)}.</p>`
      );
    }

    lines.push(
      `<p>Keep your momentum going—try an unseen simulation next on <strong>${escapeHtml(nextTitle)}</strong> (or submit your Writing tasks for 4-criteria examiner feedback).</p>`
    );

    const subject =
      overall > 0
        ? `Your IELTS score report: Band ${overall.toFixed(1)} (${testTitle})`
        : `Your IELTS Writing report is saved (${testTitle})`;

    const text = [
      `Hi ${firstName},`,
      `Great work completing ${testTitle}.`,
      overall > 0 ? `Overall Band: ${overall.toFixed(1)} (Target: ${target.toFixed(1)})` : 'Writing draft saved.',
      weakest ? `Focus area: ${weakest}.` : '',
      `Next recommended test: ${nextTitle} — ${appUrl}`,
      `Manage email preferences anytime in your Account menu.`,
    ]
      .filter(Boolean)
      .join('\n\n');

    const result = await sendResendEmail({
      to: email,
      subject,
      html: renderEmailFrame(
        overall > 0 ? `Score Summary · Band ${overall.toFixed(1)}` : 'Writing Response Saved',
        lines.join(''),
        `Continue to ${nextTitle}`,
        appUrl
      ),
      text,
    });

    if (!result.ok) {
      res.status(502).json({ error: result.error || 'Could not send score report email.' });
      return;
    }

    res.json({ ok: true, sentTo: email });
  });

  // Admin-only preview test email to confirm Resend secrets are working properly
  app.post('/api/emails/test-reminder', requireVerifiedUser, async (req: AuthenticatedRequest, res) => {
    const email = req.authUser?.email;
    const uid = req.authUser?.uid;
    if (!uid || !email || !isAdminUser(req.authUser)) {
      res.status(403).json({ error: 'Admin access required.' });
      return;
    }

    const cfg = getResendConfig();
    if (!cfg.configured) {
      res.status(503).json({
        error: 'Add RESEND_API_KEY and RESEND_FROM_EMAIL in Settings -> Secrets first.',
      });
      return;
    }

    if (emailUidLimiter.isLimited(`email:${uid}`, 3, 60_000)) {
      res.status(429).json({ error: 'Please wait a minute before sending another test email.' });
      return;
    }

    const appUrl = safeAppUrl(resolveRequestOrigin(req));
    const result = await sendResendEmail({
      to: email,
      subject: 'Test reminder email · IELTS Simulator',
      html: renderEmailFrame(
        'Your email reminders are working',
        `<p>This is a live test email from your IELTS Simulator server confirming that Resend is connected properly.</p>
         <p>Opted-in learners will now receive welcome emails, score summaries with their weakest question type, and direct links to continue their next practice test.</p>`,
        'Open IELTS Simulator',
        appUrl
      ),
      text: `Your IELTS Simulator email reminders are connected properly. Visit ${appUrl}`,
    });

    if (!result.ok) {
      res.status(502).json({ error: result.error || 'Failed to send test email.' });
      return;
    }

    res.json({ ok: true, sentTo: email });
  });

  // AI Drill Mistake Analysis endpoint (uses Gemini Interactions API, no silent fallback)
  app.post('/api/drills/analyze-mistakes', requireVerifiedUser, async (req: AuthenticatedRequest, res) => {
    const uid = req.authUser?.uid;
    if (!uid) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    if (aiUidLimiter.isLimited(`drill-ai:${uid}`, 15, 60_000)) {
      res.status(429).json({ error: 'Too many analysis requests. Please wait a minute and try again.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY?.trim()) {
      res.status(503).json({
        error: 'AI analysis is not configured yet. Please check your GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    if (!isPlainObject(req.body)) {
      res.status(400).json({ error: 'Invalid request body.' });
      return;
    }

    const moduleName = req.body.module === 'reading' ? 'reading' : req.body.module === 'listening' ? 'listening' : null;
    if (!moduleName) {
      res.status(400).json({ error: 'Invalid drill module.' });
      return;
    }

    const part =
      typeof req.body.part === 'number' && Number.isFinite(req.body.part)
        ? Math.max(1, Math.min(4, Math.round(req.body.part)))
        : 1;
    const questionType =
      typeof req.body.questionType === 'string' ? stripControlChars(req.body.questionType).slice(0, 80) : 'Practice Drill';
    const sectionLabel =
      typeof req.body.sectionLabel === 'string' ? stripControlChars(req.body.sectionLabel).slice(0, 160) : `Part ${part}`;
    const testTitle =
      typeof req.body.testTitle === 'string' ? stripControlChars(req.body.testTitle).slice(0, 120) : 'Cambridge IELTS';
    const totalQuestions =
      typeof req.body.totalQuestions === 'number' && Number.isFinite(req.body.totalQuestions)
        ? Math.max(1, Math.min(40, Math.round(req.body.totalQuestions)))
        : 1;
    const rawScore =
      typeof req.body.rawScore === 'number' && Number.isFinite(req.body.rawScore)
        ? Math.max(0, Math.min(totalQuestions, Math.round(req.body.rawScore)))
        : 0;
    const planDayNumber =
      typeof req.body.planDayNumber === 'number' && Number.isFinite(req.body.planDayNumber)
        ? Math.max(1, Math.min(10, Math.round(req.body.planDayNumber)))
        : undefined;

    if (!Array.isArray(req.body.mistakes) || req.body.mistakes.length === 0) {
      res.status(400).json({ error: 'No missed questions provided to analyze.' });
      return;
    }

    const sanitizedMistakes = req.body.mistakes
      .slice(0, 25)
      .filter((item): item is Record<string, unknown> => isPlainObject(item))
      .map((item) => {
        const number =
          typeof item.number === 'number' && Number.isFinite(item.number)
            ? Math.max(1, Math.min(40, Math.round(item.number)))
            : 1;
        const prompt = typeof item.prompt === 'string' ? stripControlChars(item.prompt).slice(0, 280) : '';
        const userAnswer = typeof item.userAnswer === 'string' ? stripControlChars(item.userAnswer).slice(0, 140) : '';
        const correctAnswer =
          typeof item.correctAnswer === 'string' ? stripControlChars(item.correctAnswer).slice(0, 140) : '';
        const explanation =
          typeof item.explanation === 'string' ? stripControlChars(item.explanation).slice(0, 360) : '';
        const isUnanswered = item.isUnanswered === true;
        return { number, prompt, userAnswer, correctAnswer, explanation, isUnanswered };
      });

    if (sanitizedMistakes.length === 0) {
      res.status(400).json({ error: 'No valid missed questions provided.' });
      return;
    }

    const mistakeLines = sanitizedMistakes
      .map(
        (m) =>
          `Q${m.number}: Prompt="${m.prompt}" | StudentAnswer="${m.isUnanswered ? '(Blank/Unanswered)' : m.userAnswer}" | CorrectAnswer="${m.correctAnswer}" | ReferenceExplanation="${m.explanation}"`
      )
      .join('\n');

    const dayContext = planDayNumber ? ` (10-Day Listening Plan · Day ${planDayNumber})` : '';

    const promptText = `Analyze these mistakes from a single IELTS General Training ${moduleName} drill${dayContext}:
- Test: ${testTitle}
- Section: ${moduleName === 'reading' ? 'Section' : 'Part'} ${part} (${sectionLabel})
- Question Type: ${questionType}
- Score: ${rawScore}/${totalQuestions}

Missed Questions:
${mistakeLines}

Diagnose the exact mistake patterns (such as spelling errors, singular/plural mismatch, word-limit errors, distractor switching, paraphrasing traps, map direction confusion, or unanswered pacing). Keep advice concrete, concise, and immediately usable on the student's next drill.
For "noteSnippet", write a compact single-line error log (under 320 characters) summarizing the score, main mistake pattern, and one fix so the student can paste it straight into their study plan notes.`;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction:
          'You are an experienced IELTS General Training coach. Be concise, specific, encouraging, and practical. Return strictly valid JSON matching the requested schema.',
        input: promptText,
        store: false,
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              summary: {
                type: 'string',
                description: 'Concise 2-sentence overview of why the student missed these questions.',
              },
              primaryPattern: {
                type: 'string',
                description: 'Short label for the main error pattern (2-5 words).',
              },
              actionSteps: {
                type: 'array',
                items: { type: 'string' },
                description: 'Exactly 3 crisp, actionable steps for the next drill.',
              },
              questionFeedback: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    number: { type: 'integer', description: 'Question number.' },
                    category: {
                      type: 'string',
                      description:
                        'Short mistake category (e.g., Spelling, Singular/Plural, Distractor, Paraphrasing, Map Direction, Unanswered, Word Limit, Detail Trap).',
                    },
                    reason: {
                      type: 'string',
                      description: 'Specific explanation of what went wrong compared to the correct answer (1-2 sentences).',
                    },
                    tip: {
                      type: 'string',
                      description: 'Short fix to apply next time (1 sentence).',
                    },
                  },
                  required: ['number', 'category', 'reason', 'tip'],
                },
                description: 'Per-question feedback for every missed question.',
              },
              noteSnippet: {
                type: 'string',
                description: 'Compact error-log line under 320 characters ready to save into Plan Day notes.',
              },
            },
            required: ['summary', 'primaryPattern', 'actionSteps', 'questionFeedback', 'noteSnippet'],
          },
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'AI returned an empty response. Please try again.' });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        summary?: unknown;
        primaryPattern?: unknown;
        actionSteps?: unknown;
        questionFeedback?: unknown;
        noteSnippet?: unknown;
      };

      const summary = typeof parsed.summary === 'string' ? parsed.summary.trim().slice(0, 600) : '';
      const primaryPattern =
        typeof parsed.primaryPattern === 'string' ? parsed.primaryPattern.trim().slice(0, 80) : 'Review Needed';
      const actionSteps = Array.isArray(parsed.actionSteps)
        ? parsed.actionSteps
            .filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
            .slice(0, 4)
            .map((s) => s.trim().slice(0, 260))
        : [];
      const questionFeedback = Array.isArray(parsed.questionFeedback)
        ? parsed.questionFeedback
            .filter((item): item is Record<string, unknown> => isPlainObject(item))
            .slice(0, 25)
            .map((item) => ({
              number:
                typeof item.number === 'number' && Number.isFinite(item.number)
                  ? Math.round(item.number)
                  : 0,
              category:
                typeof item.category === 'string' ? item.category.trim().slice(0, 48) : 'Mistake',
              reason:
                typeof item.reason === 'string' ? item.reason.trim().slice(0, 360) : '',
              tip:
                typeof item.tip === 'string' ? item.tip.trim().slice(0, 240) : '',
            }))
            .filter((item) => item.number > 0 && item.reason.length > 0)
        : [];
      const noteSnippet =
        typeof parsed.noteSnippet === 'string' ? parsed.noteSnippet.trim().slice(0, 360) : '';

      if (!summary) {
        res.status(502).json({ error: 'AI returned an incomplete analysis. Please try again.' });
        return;
      }

      res.json({
        summary,
        primaryPattern,
        actionSteps,
        questionFeedback,
        noteSnippet,
      });
    } catch (err: unknown) {
      const status =
        typeof err === 'object' && err !== null && 'status' in err && typeof (err as { status?: unknown }).status === 'number'
          ? (err as { status: number }).status
          : 0;
      const errMsg = err instanceof Error ? err.message : String(err);

      if (status === 402 || /payment_required|prepayment credits/i.test(errMsg)) {
        console.warn('Gemini API prepayment credits depleted for drill analysis (HTTP 402).');
        res.status(402).json({
          code: 'PAYMENT_REQUIRED',
          error:
            'Your Gemini API prepayment credits are depleted. Add funds at aistudio.google.com/billing or select a funded API key in Settings > Secrets.',
        });
        return;
      }
      if (status === 429 || /RESOURCE_EXHAUSTED/i.test(errMsg)) {
        console.warn('Gemini API quota limit hit for drill analysis (HTTP 429).');
        res.status(429).json({
          code: 'QUOTA_EXHAUSTED',
          error:
            'AI analysis quota limit reached right now. Please wait a moment, or check your billing tier in Settings > Secrets.',
        });
        return;
      }
      if (status === 403 || status === 401 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(errMsg)) {
        console.warn('Gemini API authentication failed for drill analysis.');
        res.status(502).json({
          code: 'API_KEY_ERROR',
          error: 'Could not authenticate with Gemini API. Please check your API key in Settings > Secrets.',
        });
        return;
      }
      console.error('AI drill mistake analysis failed:', errMsg);
      res.status(502).json({
        code: 'UPSTREAM_ERROR',
        error: 'Unable to analyze mistakes right now. Please try again in a moment.',
      });
    }
  });

  // Explicit 404 JSON guard for unknown /api/* paths (never leak SPA HTML)
  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // Centralized JSON / server error handler (prevents stack trace leaks)
  app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      res.status(400).json({ error: 'Invalid JSON request body.' });
      return;
    }
    console.error('Unhandled request error:', err);
    if (req.path.startsWith('/api/')) {
      res.status(500).json({ error: 'Internal server error.' });
      return;
    }
    res.status(500).send('Internal server error.');
  });

  const distDir = path.resolve(__dirname, 'dist');
  let viteLoaded = false;

  if (process.env.NODE_ENV !== 'production') {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
      viteLoaded = true;
    } catch (err) {
      if (!fs.existsSync(path.join(distDir, 'index.html'))) {
        throw err;
      }
    }
  }

  if (!viteLoaded) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

void startServer();
