import React, { useCallback, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { Mail, Trash2, UserPlus } from 'lucide-react';
import { EmailConfig, fetchEmailConfig, sendAdminTestEmail } from '../../services/emailService';
import {
  inviteExaminerByEmail,
  isValidEmailAddress,
  listRoleInvites,
  listStaffRoles,
  revokeRoleInvite,
  revokeStaffRole,
} from '../../services/roleService';
import { RoleInviteRecord, StaffRoleRecord } from '../../types/exam';

interface AdminRolesPanelProps {
  adminUid: string;
  firebaseUser?: User | null;
}

export const AdminRolesPanel: React.FC<AdminRolesPanelProps> = ({ adminUid, firebaseUser = null }) => {
  const [staff, setStaff] = useState<StaffRoleRecord[]>([]);
  const [invites, setInvites] = useState<RoleInviteRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [emailInput, setEmailInput] = useState('');
  const [labelInput, setLabelInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [emailConfig, setEmailConfig] = useState<EmailConfig | null>(null);
  const [sendingTestEmail, setSendingTestEmail] = useState(false);
  const [testEmailStatus, setTestEmailStatus] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  const loadDirectory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [staffList, inviteList] = await Promise.all([
        listStaffRoles(),
        listRoleInvites(),
      ]);
      setStaff(staffList);
      setInvites(inviteList);
    } catch {
      setError('Unable to load the role directory right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDirectory();
    void fetchEmailConfig().then((cfg) => setEmailConfig(cfg));
  }, [loadDirectory]);

  const handleSendAdminTestEmail = async () => {
    if (!firebaseUser) return;
    setSendingTestEmail(true);
    setTestEmailStatus(null);
    const result = await sendAdminTestEmail(firebaseUser);
    if (result.ok) {
      setTestEmailStatus({
        kind: 'success',
        text: `Test reminder email sent to ${result.sentTo || firebaseUser.email || 'your account email'}.`,
      });
    } else {
      setTestEmailStatus({
        kind: 'error',
        text: result.error || 'Could not send test email. Check RESEND_API_KEY in Secrets.',
      });
    }
    setSendingTestEmail(false);
  };

  const handleInviteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);

    if (!isValidEmailAddress(emailInput)) {
      setError('Please enter a valid Google email address.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await inviteExaminerByEmail(adminUid, emailInput, labelInput);
      setEmailInput('');
      setLabelInput('');
      setFeedback(`Examiner invitation created for ${created.email}. Access activates on their next verified Google sign-in.`);
      await loadDirectory();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create examiner invite.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRevokeInvite = async (invite: RoleInviteRecord) => {
    setBusyId(invite.email);
    setError(null);
    setFeedback(null);
    try {
      await revokeRoleInvite(invite.email, invite.claimedByUid);
      setFeedback(`Revoked examiner access for ${invite.email}.`);
      await loadDirectory();
    } catch {
      setError(`Could not revoke access for ${invite.email}.`);
    } finally {
      setBusyId(null);
    }
  };

  const handleRevokeStaff = async (member: StaffRoleRecord) => {
    setBusyId(member.uid);
    setError(null);
    setFeedback(null);
    try {
      await revokeStaffRole(member.uid, member.email);
      setFeedback(`Removed ${member.displayName} (${member.email}) from examiners.`);
      await loadDirectory();
    } catch {
      setError(`Could not remove ${member.displayName}.`);
    } finally {
      setBusyId(null);
    }
  };

  const pendingInvites = invites.filter((i) => i.status === 'pending');

  return (
    <div className="space-y-6">
      {/* Grant Examiner Access Form */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Assign Examiner Role
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Enter a verified Google email address. Examiner access activates automatically the moment that user signs in.
          </p>
        </div>

        <form onSubmit={(e) => void handleInviteSubmit(e)} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <label className="md:col-span-5 space-y-1">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Google email address
            </span>
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="examiner@example.com"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30"
            />
          </label>
          <label className="md:col-span-4 space-y-1">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Name or note (optional)
            </span>
            <input
              type="text"
              maxLength={120}
              value={labelInput}
              onChange={(e) => setLabelInput(e.target.value)}
              placeholder="e.g., Senior Writing Tutor"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/30 dark:focus:ring-sky-400/30"
            />
          </label>
          <div className="md:col-span-3">
            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 h-[42px] sm:h-[38px]"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{submitting ? 'Assigning...' : 'Grant Examiner Role'}</span>
            </button>
          </div>
        </form>

        {error && (
          <p className="text-xs text-rose-700 dark:text-rose-400" role="alert">
            {error}
          </p>
        )}
        {feedback && (
          <p className="text-xs text-emerald-700 dark:text-emerald-400">
            {feedback}
          </p>
        )}
      </section>

      {/* Pending Invitations */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Pending Invitations
          </h3>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {pendingInvites.length} pending
          </span>
        </div>

        {loading ? (
          <div className="p-6 text-xs text-slate-500 dark:text-slate-400">Loading invitations...</div>
        ) : pendingInvites.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            No pending examiner invitations.
          </div>
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
              {pendingInvites.map((invite) => (
                <div key={invite.email} className="p-4 flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <p className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100 break-all">
                      {invite.email}
                    </p>
                    {invite.label && (
                      <p className="text-xs text-slate-600 dark:text-slate-400">{invite.label}</p>
                    )}
                    <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                      Pending first sign-in
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={busyId === invite.email}
                    onClick={() => void handleRevokeInvite(invite)}
                    className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-800/70 text-xs font-semibold text-rose-700 dark:text-rose-400 shrink-0 disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Revoke</span>
                  </button>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <th className="py-2.5 px-6">Email</th>
                    <th className="py-2.5 px-4">Label</th>
                    <th className="py-2.5 px-4">Status</th>
                    <th className="py-2.5 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {pendingInvites.map((invite) => (
                    <tr key={invite.email} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                      <td className="py-3 px-6 font-mono text-xs text-slate-900 dark:text-slate-100">
                        {invite.email}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-400">
                        {invite.label || '—'}
                      </td>
                      <td className="py-3 px-4 text-xs font-medium text-amber-700 dark:text-amber-400 whitespace-nowrap">
                        Pending first sign-in
                      </td>
                      <td className="py-3 px-6 text-right whitespace-nowrap">
                        <button
                          type="button"
                          disabled={busyId === invite.email}
                          onClick={() => void handleRevokeInvite(invite)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:underline disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Revoke</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      {/* Active Staff Directory */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Active Staff
          </h3>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            {staff.length} active
          </span>
        </div>

        {loading ? (
          <div className="p-6 text-xs text-slate-500 dark:text-slate-400">Loading staff directory...</div>
        ) : staff.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            No active staff records found yet.
          </div>
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-800">
              {staff.map((member) => {
                const isSelfAdmin = member.uid === adminUid || member.role === 'admin';
                return (
                  <div key={member.uid} className="p-4 flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {member.displayName}
                      </p>
                      <p className="font-mono text-xs text-slate-600 dark:text-slate-400 break-all">
                        {member.email}
                      </p>
                      <p className="text-xs font-semibold capitalize text-slate-700 dark:text-slate-300">
                        {member.role === 'admin' ? 'Admin · Full Access' : 'Examiner'}
                      </p>
                    </div>
                    {isSelfAdmin ? (
                      <span className="text-xs text-slate-400 dark:text-slate-500 shrink-0 py-1.5">
                        Protected
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === member.uid}
                        onClick={() => void handleRevokeStaff(member)}
                        className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-800/70 text-xs font-semibold text-rose-700 dark:text-rose-400 shrink-0 disabled:opacity-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Revoke</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <th className="py-2.5 px-6">Name</th>
                    <th className="py-2.5 px-4">Email</th>
                    <th className="py-2.5 px-4">Role</th>
                    <th className="py-2.5 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {staff.map((member) => {
                    const isSelfAdmin = member.uid === adminUid || member.role === 'admin';
                    return (
                      <tr key={member.uid} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                        <td className="py-3 px-6 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                          {member.displayName}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-600 dark:text-slate-400">
                          {member.email}
                        </td>
                        <td className="py-3 px-4 text-xs font-semibold capitalize text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {member.role === 'admin' ? 'Admin · Full Access' : 'Examiner'}
                        </td>
                        <td className="py-3 px-6 text-right whitespace-nowrap">
                          {isSelfAdmin ? (
                            <span className="text-xs text-slate-400 dark:text-slate-500">Protected</span>
                          ) : (
                            <button
                              type="button"
                              disabled={busyId === member.uid}
                              onClick={() => void handleRevokeStaff(member)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:underline disabled:opacity-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Revoke</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      {/* Email Reminders Verification */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Email Reminders Verification
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
            Configure <span className="font-mono text-slate-800 dark:text-slate-200">RESEND_API_KEY</span> and{' '}
            <span className="font-mono text-slate-800 dark:text-slate-200">RESEND_FROM_EMAIL</span> in Settings → Secrets
            to enable welcome and score summary emails. Add{' '}
            <span className="font-mono text-slate-800 dark:text-slate-200">RESEND_AUDIENCE_ID</span> to sync opted-in
            students for scheduled Day 1 / Day 3 / Day 7 study reminders.
          </p>
          {emailConfig && (
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-0.5">
              {emailConfig.configured
                ? `API key active · ${
                    emailConfig.fromConfigured
                      ? 'Custom sender configured'
                      : 'Using onboarding@resend.dev (test mode: only delivers to your own Resend account email)'
                  }${emailConfig.audienceSyncEnabled ? ' · Audience sync enabled' : ''}`
                : 'Email delivery is not configured yet. Add RESEND_API_KEY in Secrets to activate.'}
            </p>
          )}
          {testEmailStatus && (
            <p
              className={`text-xs pt-0.5 ${
                testEmailStatus.kind === 'success'
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
              role={testEmailStatus.kind === 'error' ? 'alert' : undefined}
            >
              {testEmailStatus.text}
            </p>
          )}
        </div>

        <button
          type="button"
          disabled={sendingTestEmail || !firebaseUser || !emailConfig?.configured}
          onClick={() => void handleSendAdminTestEmail()}
          className="w-full sm:w-auto min-h-[42px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
        >
          <Mail className="w-3.5 h-3.5" />
          <span>{sendingTestEmail ? 'Sending...' : 'Send test email to me'}</span>
        </button>
      </section>
    </div>
  );
};
