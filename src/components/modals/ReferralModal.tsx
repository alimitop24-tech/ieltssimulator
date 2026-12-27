import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Gift, Share2, Sparkles, Unlock, X } from 'lucide-react';
import { TEST_CATALOG, getTestInfo } from '../../data/testCatalog';
import { buildReferralLink } from '../../services/referralService';
import { ReferralSummary, TestId } from '../../types/exam';

interface ReferralModalProps {
  open: boolean;
  loading?: boolean;
  summary: ReferralSummary | null;
  unlockedTestIds: Set<TestId>;
  redeemingTestId?: TestId | null;
  error?: string | null;
  onClose: () => void;
  onRedeemForTest?: (testId: TestId) => Promise<void>;
}

export const ReferralModal: React.FC<ReferralModalProps> = ({
  open,
  loading = false,
  summary,
  unlockedTestIds,
  redeemingTestId = null,
  error = null,
  onClose,
  onRedeemForTest,
}) => {
  const [copied, setCopied] = useState(false);

  const lockedPaidTests = useMemo(
    () => TEST_CATALOG.filter((t) => t.id !== 'test1' && !unlockedTestIds.has(t.id)),
    [unlockedTestIds]
  );

  const [selectedTestId, setSelectedTestId] = useState<TestId>('test2');

  useEffect(() => {
    if (lockedPaidTests.length > 0 && !lockedPaidTests.some((t) => t.id === selectedTestId)) {
      setSelectedTestId(lockedPaidTests[0].id);
    }
  }, [lockedPaidTests, selectedTestId]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !redeemingTestId) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose, redeemingTestId]);

  if (!open) return null;

  const inviteUrl = summary?.code ? buildReferralLink(summary.code) : '';
  const canShareNative = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    if (!inviteUrl) return;
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleShare = async () => {
    if (!inviteUrl || !canShareNative) return;
    try {
      await navigator.share({
        title: 'Practice IELTS General Training Together',
        text: 'Sign up with my link and complete 1 Listening or Reading test—we both unlock an extra IELTS mock test free!',
        url: inviteUrl,
      });
    } catch {
      // User cancelled share sheet
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/65 backdrop-blur-[2px] p-0 sm:p-4 anim-backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-label="Refer a friend to unlock free tests"
    >
      <div className="w-full max-w-xl bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[90vh] anim-sheet-up sm:anim-modal-in">
        <div className="sm:hidden w-10 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mt-2.5 shrink-0" aria-hidden="true" />
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 shrink-0">
          <div className="space-y-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e3a5f] dark:text-sky-400">
              <Gift className="w-3.5 h-3.5 shrink-0" />
              <span>Refer a Friend · Both Get a Free Test</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
              Invite friends &amp; unlock up to 3 extra tests
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={Boolean(redeemingTestId)}
            aria-label="Close referral dialog"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 pb-6 safe-pb space-y-5 flex-1 min-h-0 overflow-y-auto">
          {/* How it works */}
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 text-xs">
            <li className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 p-3.5 space-y-1">
              <span className="font-mono font-semibold text-[#1e3a5f] dark:text-sky-400">01 · Share</span>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                Send your personal invite link to a friend preparing for IELTS.
              </p>
            </li>
            <li className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 p-3.5 space-y-1">
              <span className="font-mono font-semibold text-[#1e3a5f] dark:text-sky-400">02 · Practice</span>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                They sign in with Google and finish 1 Listening or Reading test.
              </p>
            </li>
            <li className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 p-3.5 space-y-1">
              <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">03 · Unlock</span>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                You both earn 1 free test unlock (up to 3 free tests per account).
              </p>
            </li>
          </ol>

          {/* Pending / Qualified status for invited user */}
          {summary?.invitedStatus === 'pending' && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 px-4 py-3 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
              You joined with a friend&apos;s invite link! Finish <strong>1 Listening or Reading test</strong> (such as free Test 1) to unlock a bonus test for both you and your friend.
            </div>
          )}

          {/* Share link box */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Your referral invite link
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                readOnly
                value={loading ? 'Generating your invite link...' : inviteUrl}
                onFocus={(e) => e.currentTarget.select()}
                aria-label="Your referral invite link"
                className="flex-1 min-h-[42px] px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 select-all"
              />
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={!inviteUrl || loading}
                  onClick={() => void handleCopy()}
                  className="flex-1 sm:flex-none min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-colors disabled:opacity-50 whitespace-nowrap"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Link'}</span>
                </button>
                {canShareNative && (
                  <button
                    type="button"
                    disabled={!inviteUrl || loading}
                    onClick={() => void handleShare()}
                    className="flex-1 sm:flex-none min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-1 min-[340px]:grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 sm:p-3.5">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Credits Ready
              </p>
              <p className="text-xl sm:text-2xl font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400 mt-0.5">
                {summary?.usableCredits ?? 0}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 sm:p-3.5">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Pending Friends
              </p>
              <p className="text-xl sm:text-2xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                {summary?.pendingFriendsCount ?? 0}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 sm:p-3.5">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Referral Unlocks
              </p>
              <p className="text-xl sm:text-2xl font-mono font-bold tabular-nums text-slate-900 dark:text-slate-100 mt-0.5">
                {summary?.unlockedTests.length ?? 0}/{summary?.maxUnlocks ?? 3}
              </p>
            </div>
          </div>

          {/* Claim available credit directly */}
          {summary && summary.usableCredits > 0 && lockedPaidTests.length > 0 && onRedeemForTest && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>
                  You have {summary.usableCredits} free test unlock{summary.usableCredits === 1 ? '' : 's'} ready to claim
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <select
                  value={selectedTestId}
                  onChange={(e) => setSelectedTestId(e.target.value as TestId)}
                  aria-label="Choose a locked test to unlock for free"
                  className="flex-1 min-h-[42px] px-3 py-2 text-xs font-medium rounded-lg border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                >
                  {lockedPaidTests.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title} ({t.subtitle})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={Boolean(redeemingTestId)}
                  onClick={() => void onRedeemForTest(selectedTestId)}
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-colors disabled:opacity-50 whitespace-nowrap"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  <span>{redeemingTestId ? 'Unlocking...' : 'Unlock Free Now'}</span>
                </button>
              </div>
            </div>
          )}

          {error && (
            <p className="text-xs text-rose-700 dark:text-rose-400" role="alert">
              {error}
            </p>
          )}

          {/* Previously unlocked via referral */}
          {summary && summary.unlockedTests.length > 0 && (
            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Tests unlocked with referrals
              </p>
              <div className="space-y-1.5">
                {summary.unlockedTests.map((u) => (
                  <div
                    key={u.slotId}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 text-xs"
                  >
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                      {getTestInfo(u.testId).title}
                    </span>
                    <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 shrink-0">
                      {u.rewardType === 'friend' ? 'Welcome Bonus' : 'Friend Referral'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
