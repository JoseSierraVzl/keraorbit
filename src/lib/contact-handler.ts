import { contactPayloadSchema, MAX_PAYLOAD_BYTES } from './contact-schema';
import { insertInboundLead, updateLeadEmailStatus } from '../services/d1';
import { sendLeadNotificationEmail } from '../services/resend';
import { verifyTurnstileToken } from '../services/turnstile';
import type { D1DatabaseLike, EmailStatus } from '../types/leads';

export interface ContactHandlerEnv {
  DB?: D1DatabaseLike;
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  TURNSTILE_ALLOWED_HOSTNAMES?: string;
}

export interface ContactHandlerDeps {
  fetchImpl?: typeof fetch;
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function parseAllowedHostnames(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

export async function handleContactPost(
  request: Request,
  runtimeEnv: ContactHandlerEnv,
  deps: ContactHandlerDeps = {},
): Promise<Response> {
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ ok: false, error: 'Unsupported media type.' }, 415);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid request body.' }, 400);
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_PAYLOAD_BYTES) {
    return jsonResponse({ ok: false, error: 'Payload too large.' }, 413);
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400);
  }

  const validation = contactPayloadSchema.safeParse(parsedJson);
  if (!validation.success) {
    return jsonResponse({ ok: false, error: 'Please check the required fields.' }, 400);
  }

  const data = validation.data;
  const secretKey = runtimeEnv.TURNSTILE_SECRET_KEY ?? '';
  const remoteIp = request.headers.get('cf-connecting-ip');

  const turnstileResult = await verifyTurnstileToken({
    secretKey,
    token: data.turnstile_token,
    remoteIp,
    allowedHostnames: parseAllowedHostnames(runtimeEnv.TURNSTILE_ALLOWED_HOSTNAMES),
    fetchImpl: deps.fetchImpl,
  });

  if (!turnstileResult.ok) {
    return jsonResponse({ ok: false, error: 'Security verification failed.' }, 403);
  }

  const leadInput = {
    name: data.name,
    email: data.email,
    website_or_social: data.website_or_social,
    service_interest: data.service_interest,
    message: data.message,
    locale: data.locale,
    utm_source: data.utm_source,
    utm_campaign: data.utm_campaign,
  };

  let savedId: string | undefined;
  let dbFailed = false;

  if (runtimeEnv.DB) {
    try {
      const saved = await insertInboundLead(runtimeEnv.DB, leadInput);
      savedId = saved.id;
    } catch {
      dbFailed = true;
      console.error('[api/contact] D1 insert failed');
    }
  } else {
    dbFailed = true;
    console.error('[api/contact] D1 binding unavailable');
  }

  let emailStatus: EmailStatus = 'failed';
  if (runtimeEnv.RESEND_API_KEY) {
    const emailResult = await sendLeadNotificationEmail({
      apiKey: runtimeEnv.RESEND_API_KEY,
      lead: { ...leadInput, id: savedId },
      fetchImpl: deps.fetchImpl,
    });
    if (emailResult.ok) {
      emailStatus = 'sent';
    } else {
      console.error('[api/contact] Resend delivery failed');
    }
  } else {
    console.error('[api/contact] RESEND_API_KEY missing');
  }

  if (savedId && runtimeEnv.DB) {
    try {
      await updateLeadEmailStatus(runtimeEnv.DB, savedId, emailStatus);
    } catch {
      console.error('[api/contact] D1 status update failed');
    }
  }

  if (dbFailed && emailStatus !== 'sent') {
    return jsonResponse(
      { ok: false, error: 'Unable to process request right now. Please try again.' },
      500,
    );
  }

  return jsonResponse(
    {
      ok: true,
      id: savedId ?? null,
      emailStatus,
    },
    200,
  );
}
