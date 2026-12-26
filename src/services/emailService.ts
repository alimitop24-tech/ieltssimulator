import { User } from 'firebase/auth';
import { TestId } from '../types/exam';

export interface EmailConfig {
  configured: boolean;
  fromConfigured?: boolean;
  audienceSyncEnabled: boolean;
}

async function authHeaders(user: User): Promise<HeadersInit> {
  const token = await user.getIdToken();
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function fetchEmailConfig(): Promise<EmailConfig> {
  try {
    const res = await fetch('/api/emails/config');
    if (!res.ok) return { configured: false, fromConfigured: false, audienceSyncEnabled: false };
    return (await res.json()) as EmailConfig;
  } catch {
    return { configured: false, fromConfigured: false, audienceSyncEnabled: false };
  }
}

export async function syncEmailPreference(
  user: User,
  optIn: boolean,
  sendWelcome = false
): Promise<{ ok: boolean; configured: boolean; welcomed?: boolean; welcomeError?: string }> {
  try {
    const res = await fetch('/api/emails/preferences', {
      method: 'POST',
      headers: await authHeaders(user),
      body: JSON.stringify({ optIn, sendWelcome }),
    });
    if (!res.ok) {
      return { ok: false, configured: false };
    }
    return (await res.json()) as {
      ok: boolean;
      configured: boolean;
      welcomed?: boolean;
      welcomeError?: string;
    };
  } catch {
    return { ok: false, configured: false };
  }
}

interface ScoreSummaryEmailPayload {
  testId: TestId;
  overallBand: number;
  targetBand: number;
  listeningBand?: number;
  readingBand?: number;
  weakestArea?: string;
  nextTestTitle?: string;
}

export async function sendScoreSummaryEmail(
  user: User,
  payload: ScoreSummaryEmailPayload
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch('/api/emails/score-summary', {
      method: 'POST',
      headers: await authHeaders(user),
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok) {
      return { ok: false, error: data.error || 'Could not send email report.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error while sending email report.' };
  }
}

export async function sendAdminTestEmail(
  user: User
): Promise<{ ok: boolean; sentTo?: string; error?: string }> {
  try {
    const res = await fetch('/api/emails/test-reminder', {
      method: 'POST',
      headers: await authHeaders(user),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      sentTo?: string;
      error?: string;
    };
    if (!res.ok) {
      return { ok: false, error: data.error || 'Could not send test email.' };
    }
    return { ok: true, sentTo: data.sentTo };
  } catch {
    return { ok: false, error: 'Network error while sending test email.' };
  }
}
