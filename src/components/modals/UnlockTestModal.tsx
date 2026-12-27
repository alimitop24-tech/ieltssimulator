import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { loadStripe, Stripe } from '@stripe/stripe-js';
import { Check, Gift, Lock, RotateCcw, ShieldCheck, Unlock, X } from 'lucide-react';
import { User } from 'firebase/auth';
import { getTestInfo } from '../../data/testCatalog';
import {
  createCheckoutSession,
  formatPrice,
  PaymentApiError,
  PaymentConfig,
  PurchaseReceipt,
  verifyPaymentSession,
} from '../../services/paymentService';
import { ExamScope, ReferralSummary, TestId } from '../../types/exam';

interface UnlockTestModalProps {
  open: boolean;
  user: User;
  testId: TestId;
  targetScope: ExamScope;
  paymentConfig: PaymentConfig | null;
  referralSummary?: ReferralSummary | null;
  onRedeemReferral?: (testId: TestId) => Promise<void>;
  onOpenReferral?: () => void;
  onClose: () => void;
  onUnlocked: (testId: TestId, receipt?: PurchaseReceipt) => void;
}

const SCOPE_LABELS: Record<ExamScope, string> = {
  full: 'Full Exam',
  listening: 'Listening Module',
  reading: 'Reading Module',
  writing: 'Writing Module',
};

const stripePromiseCache = new Map<string, Promise<Stripe | null>>();

function getCachedStripePromise(publishableKey: string): Promise<Stripe | null> {
  const existing = stripePromiseCache.get(publishableKey);
  if (existing) return existing;
  const created = loadStripe(publishableKey);
  stripePromiseCache.set(publishableKey, created);
  return created;
}

export const UnlockTestModal: React.FC<UnlockTestModalProps> = ({
  open,
  user,
  testId,
  targetScope,
  paymentConfig,
  referralSummary = null,
  onRedeemReferral,
  onOpenReferral,
  onClose,
  onUnlocked,
}) => {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [redeemingReferral, setRedeemingReferral] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attemptCounter, setAttemptCounter] = useState(0);

  const sessionIdRef = useRef<string | null>(null);
  sessionIdRef.current = sessionId;

  const testInfo = getTestInfo(testId);
  const priceCents = paymentConfig?.priceCents ?? 200;
  const priceDisplay = formatPrice(priceCents);
  const publishableKey = paymentConfig?.publishableKey ?? null;
  const isConfigured = Boolean(paymentConfig?.configured && publishableKey);

  const stripePromise = useMemo(() => {
    if (!publishableKey) return null;
    return getCachedStripePromise(publishableKey);
  }, [publishableKey]);

  useEffect(() => {
    if (!open) {
      setClientSecret(null);
      setSessionId(null);
      setError(null);
      setLoading(false);
      setVerifying(false);
      setRedeemingReferral(false);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !verifying && !redeemingReferral) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose, verifying, redeemingReferral]);

  useEffect(() => {
    if (!open || !isConfigured) return;

    let cancelled = false;
    setLoading(true);
    setError(null);
    setClientSecret(null);
    setSessionId(null);

    void createCheckoutSession(user, testId)
      .then((res) => {
        if (cancelled) return;
        setClientSecret(res.clientSecret);
        setSessionId(res.sessionId);
        try {
          localStorage.setItem(`ielts_pending_session_${user.uid}`, res.sessionId);
        } catch {
          // Ignore storage issues
        }
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof PaymentApiError && err.alreadyUnlocked) {
          onUnlocked(testId, err.receipt);
          return;
        }
        setError(err instanceof Error ? err.message : 'Unable to start checkout.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, isConfigured, user, testId, attemptCounter, onUnlocked]);

  const handleCheckoutComplete = useCallback(async () => {
    const activeSessionId = sessionIdRef.current;
    if (!activeSessionId) return;
    setVerifying(true);
    setError(null);
    try {
      const verified = await verifyPaymentSession(user, activeSessionId);
      try {
        localStorage.removeItem(`ielts_pending_session_${user.uid}`);
      } catch {
        // Ignore storage issues
      }
      onUnlocked(verified.testId, verified.receipt);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Payment completed, but verification failed. Please retry.'
      );
    } finally {
      setVerifying(false);
    }
  }, [onUnlocked, user]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/65 backdrop-blur-[2px] p-0 sm:p-4 anim-backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-label={`Unlock ${testInfo.title} for ${priceDisplay}`}
    >
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-700 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[90vh] anim-sheet-up sm:anim-modal-in">
        <div className="sm:hidden w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mt-2.5 shrink-0" aria-hidden="true" />
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 shrink-0">
          <div className="space-y-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1e3a5f] dark:text-sky-400">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>One-Time Test Unlock</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {testInfo.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Unlock to start {SCOPE_LABELS[targetScope]} and get unlimited retakes for this test.
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="text-right">
              <p className="text-lg sm:text-xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {priceDisplay}
              </p>
              <p className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                CAD · One-time
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              disabled={verifying || redeemingReferral}
              aria-label="Close payment modal"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 pb-6 safe-pb space-y-5 flex-1 min-h-0 overflow-y-auto">
          {/* Included summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Listening Q1–40 (load your own MP3 or play externally)</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Answer key explanations &amp; band score conversion</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>
                {testInfo.hasReading
                  ? 'Reading Q1–40 with passage highlights & notes'
                  : 'Interactive maps & unlimited retakes'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>
                {testInfo.hasWriting
                  ? 'Writing tasks ready for examiner rubric scoring'
                  : 'Cloud-synced drafts & performance tracking'}
              </span>
            </div>
          </div>

          {/* Free Referral Credit Option */}
          {referralSummary && referralSummary.usableCredits > 0 && onRedeemReferral && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/75 dark:bg-emerald-950/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  <Gift className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {referralSummary.usableCredits} Free Referral Unlock{referralSummary.usableCredits === 1 ? '' : 's'} Available
                  </span>
                </p>
                <p className="text-xs text-emerald-700/90 dark:text-emerald-300/80">
                  Claim 1 credit ({referralSummary.unlockedTests.length}/{referralSummary.maxUnlocks} referral unlocks used) to open {testInfo.shortTitle} at $0.00.
                </p>
              </div>
              <button
                type="button"
                disabled={redeemingReferral || verifying}
                onClick={() => {
                  setRedeemingReferral(true);
                  setError(null);
                  void onRedeemReferral(testId)
                    .catch((err) => {
                      setError(err instanceof Error ? err.message : 'Could not apply referral credit.');
                    })
                    .finally(() => {
                      setRedeemingReferral(false);
                    });
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>{redeemingReferral ? 'Unlocking...' : `Unlock ${testInfo.shortTitle} Free`}</span>
              </button>
            </div>
          )}

          {!isConfigured ? (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 p-5 space-y-2 text-sm">
              <p className="font-semibold text-amber-900 dark:text-amber-200">
                Stripe checkout keys are not configured yet
              </p>
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                To accept real {priceDisplay} CAD payments per test, add{' '}
                <code className="font-mono font-semibold">STRIPE_SECRET_KEY</code> and{' '}
                <code className="font-mono font-semibold">STRIPE_PUBLISHABLE_KEY</code> in AI Studio{' '}
                <strong>Settings → Secrets</strong>, then restart the app.
              </p>
            </div>
          ) : verifying ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-8 h-8 border-2 border-[#1e3a5f] dark:border-sky-400 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Confirming payment and unlocking {testInfo.shortTitle}...
              </p>
            </div>
          ) : error ? (
            <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-5 space-y-3">
              <p className="text-sm text-rose-800 dark:text-rose-300">{error}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (sessionId && error.toLowerCase().includes('verification')) {
                      void handleCheckoutComplete();
                    } else {
                      setAttemptCounter((c) => c + 1);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>
              </div>
            </div>
          ) : loading || !clientSecret || !stripePromise ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-8 h-8 border-2 border-[#1e3a5f] dark:border-sky-400 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Preparing secure {priceDisplay} checkout...
              </p>
            </div>
          ) : (
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white">
              <EmbeddedCheckoutProvider
                stripe={stripePromise}
                options={{
                  clientSecret,
                  onComplete: () => {
                    void handleCheckoutComplete();
                  },
                }}
              >
                <EmbeddedCheckout />
              </EmbeddedCheckoutProvider>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Processed securely by Stripe · Tied to {user.email || 'your account'}</span>
            </span>
            {referralSummary &&
              referralSummary.usableCredits === 0 &&
              referralSummary.remainingCap > 0 &&
              onOpenReferral && (
                <button
                  type="button"
                  onClick={onOpenReferral}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1e3a5f] dark:text-sky-400 hover:underline"
                >
                  <Gift className="w-3.5 h-3.5" />
                  <span>Refer a friend to unlock a test free</span>
                </button>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};
