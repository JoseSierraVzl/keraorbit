import { escapeHtml, sanitizeEmailHeader } from '../lib/security';
import type { CreateLeadInput } from '../types/leads';

const RESEND_EMAILS_URL = 'https://api.resend.com/emails';
const KERAORBIT_INBOX = 'hola@keraorbit.com';

export interface SendLeadEmailParams {
  apiKey: string;
  lead: CreateLeadInput & { id?: string };
  fetchImpl?: typeof fetch;
}

export interface SendLeadEmailResult {
  ok: boolean;
}

export async function sendLeadNotificationEmail({
  apiKey,
  lead,
  fetchImpl = fetch,
}: SendLeadEmailParams): Promise<SendLeadEmailResult> {
  if (!apiKey) {
    return { ok: false };
  }

  const safeName = sanitizeEmailHeader(lead.name);
  const safeReplyTo = sanitizeEmailHeader(lead.email);
  const subject = `[KeraOrbit] Diagnosis request — ${safeName} (${lead.service_interest})`;

  const textLines = [
    `Name / Business: ${lead.name}`,
    `Email: ${lead.email}`,
    `Website / Social: ${lead.website_or_social}`,
    `Service: ${lead.service_interest}`,
    `Locale: ${lead.locale}`,
    `UTM Source: ${lead.utm_source ?? '—'}`,
    `UTM Campaign: ${lead.utm_campaign ?? '—'}`,
    `Message: ${lead.message ?? '—'}`,
    `Lead ID: ${lead.id ?? 'unsaved'}`,
  ];

  const html = `
    <div style="font-family: Inter, system-ui, sans-serif; color: #0f172a; line-height: 1.6;">
      <h2 style="margin: 0 0 16px;">New KeraOrbit diagnosis request</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Name</td><td style="padding: 6px 0;">${escapeHtml(lead.name)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Email</td><td style="padding: 6px 0;">${escapeHtml(lead.email)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Website / Social</td><td style="padding: 6px 0;">${escapeHtml(lead.website_or_social)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Service</td><td style="padding: 6px 0;">${escapeHtml(lead.service_interest)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Locale</td><td style="padding: 6px 0;">${escapeHtml(lead.locale)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">UTM Source</td><td style="padding: 6px 0;">${escapeHtml(lead.utm_source ?? '—')}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">UTM Campaign</td><td style="padding: 6px 0;">${escapeHtml(lead.utm_campaign ?? '—')}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Message</td><td style="padding: 6px 0;">${escapeHtml(lead.message ?? '—')}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Lead ID</td><td style="padding: 6px 0;">${escapeHtml(lead.id ?? 'unsaved')}</td></tr>
      </table>
    </div>
  `.trim();

  try {
    const response = await fetchImpl(RESEND_EMAILS_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `KeraOrbit <${KERAORBIT_INBOX}>`,
        to: [KERAORBIT_INBOX],
        reply_to: safeReplyTo,
        subject,
        text: textLines.join('\n'),
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    return { ok: response.ok };
  } catch {
    return { ok: false };
  }
}
