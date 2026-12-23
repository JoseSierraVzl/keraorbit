import { markSyncedSchema, MAX_PAYLOAD_BYTES } from './contact-schema';
import { extractBearerToken, timingSafeEqualString } from './security';
import { listInboundLeads, markLeadsSynced } from '../services/d1';
import type { D1DatabaseLike } from '../types/leads';

export interface InboundLeadsHandlerEnv {
  DB?: D1DatabaseLike;
  INBOUND_SYNC_TOKEN?: string;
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

function isAuthorized(request: Request, expectedToken: string | undefined): boolean {
  if (!expectedToken) return false;
  const presented = extractBearerToken(request.headers.get('authorization'));
  if (!presented) return false;
  return timingSafeEqualString(presented, expectedToken);
}

export async function handleInboundLeadsGet(
  request: Request,
  runtimeEnv: InboundLeadsHandlerEnv,
): Promise<Response> {
  if (!isAuthorized(request, runtimeEnv.INBOUND_SYNC_TOKEN)) {
    return jsonResponse({ ok: false, error: 'Unauthorized.' }, 401);
  }

  if (!runtimeEnv.DB) {
    return jsonResponse({ ok: false, error: 'Database unavailable.' }, 500);
  }

  const url = new URL(request.url);
  const unsyncedOnly = url.searchParams.get('unsynced') === 'true';
  const rawLimit = Number.parseInt(url.searchParams.get('limit') ?? '50', 10);
  const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(rawLimit, 1), 100) : 50;

  try {
    const leads = await listInboundLeads(runtimeEnv.DB, { unsyncedOnly, limit });
    return jsonResponse({ ok: true, leads }, 200);
  } catch {
    console.error('[api/inbound-leads] D1 query failed');
    return jsonResponse({ ok: false, error: 'Unable to fetch leads.' }, 500);
  }
}

export async function handleInboundLeadsPost(
  request: Request,
  runtimeEnv: InboundLeadsHandlerEnv,
): Promise<Response> {
  if (!isAuthorized(request, runtimeEnv.INBOUND_SYNC_TOKEN)) {
    return jsonResponse({ ok: false, error: 'Unauthorized.' }, 401);
  }

  if (!runtimeEnv.DB) {
    return jsonResponse({ ok: false, error: 'Database unavailable.' }, 500);
  }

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

  const validation = markSyncedSchema.safeParse(parsedJson);
  if (!validation.success) {
    return jsonResponse({ ok: false, error: 'Invalid lead IDs.' }, 400);
  }

  try {
    const syncedCount = await markLeadsSynced(runtimeEnv.DB, validation.data.ids);
    return jsonResponse({ ok: true, syncedCount }, 200);
  } catch {
    console.error('[api/inbound-leads] D1 update failed');
    return jsonResponse({ ok: false, error: 'Unable to update leads.' }, 500);
  }
}
