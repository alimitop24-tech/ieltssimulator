import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { loadStripe, Stripe } from '@stripe/stripe-js';
import { Check, ClipboardCheck, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { User } from 'firebase/auth';
import { getTestInfo } from '../../data/testCatalog';
import {
  createWritingCheckoutSession,
  formatPrice,
  PaymentConfig,
  verifyWritingCheckoutSession,
} from '../../services/paymentService';
import { ExamAttempt } from '../../types/exam';

interface WritingReviewCheckoutModalProps {
  open: boolean;
  user: User;
  attempt: ExamAttempt;
  paymentConfig: PaymentConfig | null;
  onClose: () => void;
  onPaid: (attempt: ExamAttempt) => Promise<void>;
}

const WRITING_REVIEW_PRICE_CENTS = 100;
const stripePromiseCache = new Map<string, Promise<Stripe | null>>();

function getCachedStripePromise(publishableKey: string): Promise<Stripe | null> {
  const existing = stripePromiseCache.get(publishableKey);
  if (existing) return existing;
  const created = loadStripe(publishableKey);
  stripePromiseCache.set(publishableKey, created);
  return created;
}

export const WritingReviewCheckoutModal: React.FC<WritingReviewCheckoutModalProps> = ({
  open,
  user,
  attempt,
  paymentConfig,
  onClose,
  onPaid,
}) => {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCounter, setRetryCounter] = useState(0);

  const sessionIdRef = useRef<string | null>(null);
  sessionIdRef.current = sessionId;
  const paidHandledRef = useRef(false);

  const testInfo = getTestInfo(attempt.testId);
  const priceDisplay = formatPrice(WRITING_REVIEW_PRICE_CENTS);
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
      paidHandledRef.current = false;
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !verifying) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose, verifying]);

  useEffect(() => {
    if (!open || !isConfigured) return;

    let cancelled = false;
    paidHandledRef.current = false;
    setLoading(true);
    setError(null);
    setClientSecret(null);
    setSessionId(null);

    void createWritingCheckoutSession(user, attempt.id, attempt.testId)
      .then((res) => {
        if (cancelled) return;
        setClientSecret(res.clientSecret);
        setSessionId(res.sessionId);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to start checkout for examiner review.'
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, isConfigured, user, attempt.id, attempt.testId, retryCounter]);

  const handleCheckoutComplete = useCallback(async () => {
    const activeSessionId = sessionIdRef.current;
    if (!activeSessionId || paidHandledRef.current) return;
    setVerifying(true);
    setError(null);
    try {
      await verifyWritingCheckoutSession(user, activeSessionId, attempt.id);
      paidHandledRef.current = true;
      await onPaid(attempt);
    } catch (err) {
      paidHandledRef.current = false;
      setError(
        err instanceof Error
          ? err.message
          : 'Payment completed, but verification failed. Please retry.'
      );
    } finally {
      setVerifying(false);
    }
  }, [attempt, onPaid, user]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/65 backdrop-blur-[2px] p-0 sm:p-4 anim-backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-label={`Pay ${priceDisplay} for Official Examiner Review`}
    >
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-700 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[90vh] anim-sheet-up sm:anim-modal-in">
        <div
          className="sm:hidden w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mt-2.5 shrink-0"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 shrink-0">
          <div className="space-y-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Official Examiner Review</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {testInfo.title} · Writing
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Complete payment to queue your Task 1 &amp; Task 2 essays for certified human scoring.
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
              disabled={verifying}
              aria-label="Close payment modal"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 pb-6 safe-pb space-y-5 flex-1 min-h-0 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Full 4-criteria IELTS band breakdown</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Written feedback for Task 1 &amp; Task 2</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Queued immediately after payment clears</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Linked directly to {user.email || 'your account'}</span>
            </div>
          </div>

          {!isConfigured ? (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 p-5 space-y-2 text-sm">
              <p className="font-semibold text-amber-900 dark:text-amber-200">
                Stripe checkout keys are not configured yet
              </p>
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                Paid examiner reviews require{' '}
                <code className="font-mono font-semibold">STRIPE_SECRET_KEY</code> and{' '}
                <code className="font-mono font-semibold">STRIPE_PUBLISHABLE_KEY</code> in AI Studio{' '}
                <strong>Settings → Secrets</strong>. Your essay has not been submitted yet.
              </p>
            </div>
          ) : verifying ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-8 h-8 border-2 border-emerald-700 dark:border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Verifying payment and queuing your writing review...
              </p>
            </div>
          ) : error ? (
            <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-5 space-y-3">
              <p className="text-sm text-rose-800 dark:text-rose-300">{error}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (
                      sessionId &&
                      (error.toLowerCase().includes('verif') ||
                        error.toLowerCase().includes('pending') ||
                        error.toLowerCase().includes('submit'))
                    ) {
                      void handleCheckoutComplete();
                    } else {
                      setRetryCounter((c) => c + 1);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>
              </div>
            </div>
          ) : loading || !clientSecret || !stripePromise ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-8 h-8 border-2 border-emerald-700 dark:border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto" />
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
          </div>
        </div>
      </div>
    </div>
  );
};
