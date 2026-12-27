import React, { useEffect } from 'react';
import { BookOpen, Cloud, Gift, Headphones, LogIn, PenLine, ShieldCheck, X } from 'lucide-react';
import { getTestInfo } from '../../data/testCatalog';
import { FREE_TEST_IDS } from '../../services/paymentService';
import { ExamScope, TestId } from '../../types/exam';

interface SignInModalProps {
  open: boolean;
  loading?: boolean;
  error: string | null;
  pendingTestId?: TestId | null;
  pendingScope?: ExamScope | null;
  hasPendingReferral?: boolean;
  onClose: () => void;
  onSignIn: () => void;
}

const SCOPE_LABELS: Record<ExamScope, string> = {
  full: 'Full Exam',
  listening: 'Listening Module',
  reading: 'Reading Module',
  writing: 'Writing Module',
};

export const SignInModal: React.FC<SignInModalProps> = ({
  open,
  loading = false,
  error,
  pendingTestId = null,
  pendingScope = null,
  hasPendingReferral = false,
  onClose,
  onSignIn,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const testInfo = pendingTestId ? getTestInfo(pendingTestId) : null;
  const isFreeTest = pendingTestId ? FREE_TEST_IDS.has(pendingTestId) : false;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/65 backdrop-blur-[2px] p-0 sm:p-4 anim-backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-label="Sign in with Google"
    >
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-2xl shadow-2xl relative flex flex-col max-h-[92dvh] sm:max-h-[90vh] overflow-hidden anim-sheet-up sm:anim-modal-in">
        <div className="sm:hidden w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mt-2.5 shrink-0" aria-hidden="true" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign-in dialog"
          className="absolute top-3 sm:top-4 right-3 sm:right-4 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-5 sm:p-8 pb-6 safe-pb space-y-5 sm:space-y-6 overflow-y-auto flex-1 min-h-0">
          <div className="space-y-2 pr-8">
            <p className="text-xs font-medium text-[#1e3a5f] dark:text-sky-400">
              {testInfo
                ? `${testInfo.title}${pendingScope ? ` · ${SCOPE_LABELS[pendingScope]}` : ''}`
                : 'Cambridge IELTS 14, 15, 16 & 17 · General Training'}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-tight">
              {testInfo
                ? isFreeTest
                  ? 'Sign in to start your free test'
                  : 'Sign in to unlock and start this test'
                : 'Sign in to your account'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Sign in with Google to save your exam drafts, track band score progress, and link test unlocks to your account.
            </p>
          </div>

          {hasPendingReferral && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/75 dark:bg-emerald-950/30 px-4 py-3 flex items-start gap-2.5 text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">
              <Gift className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                Invited by a friend! After signing in, complete <strong>1 Listening or Reading test</strong> and you&apos;ll both unlock an extra test free.
              </span>
            </div>
          )}

          <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 border-y border-slate-100 dark:border-slate-800 py-4">
            <li className="flex items-start gap-3">
              <Headphones className="w-4 h-4 text-[#1e3a5f] dark:text-sky-400 shrink-0 mt-0.5" />
              <span>Timed Listening Q1–40 with optional local audio playback</span>
            </li>
            <li className="flex items-start gap-3">
              <BookOpen className="w-4 h-4 text-[#1e3a5f] dark:text-sky-400 shrink-0 mt-0.5" />
              <span>Split-pane Reading Q1–40 (IELTS 14) with highlights &amp; note-taking</span>
            </li>
            <li className="flex items-start gap-3">
              <PenLine className="w-4 h-4 text-[#1e3a5f] dark:text-sky-400 shrink-0 mt-0.5" />
              <span>Writing Tasks 1 &amp; 2 with live word counts</span>
            </li>
            <li className="flex items-start gap-3">
              <Cloud className="w-4 h-4 text-[#1e3a5f] dark:text-sky-400 shrink-0 mt-0.5" />
              <span>Saved attempts, band score trends, and unlocked tests</span>
            </li>
          </ul>

          <div className="space-y-3">
            <button
              type="button"
              disabled={loading}
              onClick={onSignIn}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold rounded-lg bg-[#1e3a5f] hover:bg-[#162d4b] text-white dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors disabled:opacity-50"
            >
              <LogIn className="w-4 h-4" />
              <span>{loading ? 'Signing in...' : 'Continue with Google'}</span>
            </button>

            {error && (
              <p className="text-xs text-rose-700 dark:text-rose-400 text-center" role="alert">
                {error}
              </p>
            )}

            <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Your drafts, scores, and purchases are private to your account.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
