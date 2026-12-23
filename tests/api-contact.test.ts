import { describe, expect, it } from 'vitest';
import { handleContactPost } from '../src/lib/contact-handler';
import type { D1DatabaseLike } from '../src/types/leads';

interface StoredLead {
  id: string;
  email_status: string;
  email: string;
}

function createMockDb(records: StoredLead[]) {
  return {
    prepare(sql: string) {
      return {
        bind(...args: unknown[]) {
          return {
            async run() {
              if (sql.startsWith('INSERT INTO inbound_leads')) {
                records.push({
                  id: String(args[0]),
                  email: String(args[2]),
                  email_status: 'pending',
                });
              } else if (sql.startsWith('UPDATE inbound_leads SET email_status')) {
                const status = String(args[0]);
                const id = String(args[2]);
                const found = records.find((row) => row.id === id);
                if (found) found.email_status = status;
              }
              return { success: true, meta: { changes: 1 } };
            },
          };
        },
      };
    },
  } as unknown as D1DatabaseLike;
}

function makeRequest(body: unknown, contentType = 'application/json') {
  return new Request('https://keraorbit.com/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': contentType,
      'cf-connecting-ip': '203.0.113.10',
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

const VALID_BODY = {
  name: 'Rivera Dental',
  email: 'Alex@RiveraDental.com',
  website_or_social: 'https://riveradental.com',
  service_interest: 'web_seo',
  message: 'Need faster mobile landing page.',
  locale: 'en',
  utm_source: 'email',
  utm_campaign: 'dental-tx',
  turnstile_token: 'valid-turnstile-token',
};

describe('POST /api/contact handler', () => {
  it('rejects non-JSON content types with 415', async () => {
    const res = await handleContactPost(makeRequest('name=test', 'text/plain'), {});
    expect(res.status).toBe(415);
  });

  it('rejects payloads larger than 16 KB with 413', async () => {
    const res = await handleContactPost(
      makeRequest({ ...VALID_BODY, message: 'x'.repeat(17_000) }),
      {},
    );
    expect(res.status).toBe(413);
  });

  it('rejects invalid Turnstile verification with 403 without writing to D1', async () => {
    const records: StoredLead[] = [];
    const fetchMock: typeof fetch = async () =>
      new Response(JSON.stringify({ success: false }), { status: 200 });

    const res = await handleContactPost(
      makeRequest(VALID_BODY),
      {
        DB: createMockDb(records),
        TURNSTILE_SECRET_KEY: 'secret',
        RESEND_API_KEY: 're_test',
      },
      { fetchImpl: fetchMock },
    );

    expect(res.status).toBe(403);
    expect(records).toHaveLength(0);
  });

  it('saves lead to D1 and sends email via Resend on valid submission', async () => {
    const records: StoredLead[] = [];
    const fetchMock: typeof fetch = async (input) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.includes('turnstile')) {
        return new Response(
          JSON.stringify({ success: true, hostname: 'keraorbit.com' }),
          { status: 200 },
        );
      }
      return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 });
    };

    const res = await handleContactPost(
      makeRequest(VALID_BODY),
      {
        DB: createMockDb(records),
        TURNSTILE_SECRET_KEY: 'secret',
        RESEND_API_KEY: 're_test',
        TURNSTILE_ALLOWED_HOSTNAMES: 'keraorbit.com',
      },
      { fetchImpl: fetchMock },
    );

    const json = (await res.json()) as { ok: boolean; emailStatus: string; id: string };
    expect(res.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.emailStatus).toBe('sent');
    expect(records).toHaveLength(1);
    expect(records[0]?.email_status).toBe('sent');
    expect(records[0]?.email).toBe('alex@riveradental.com');
  });

  it('preserves lead in D1 with email_status=failed when Resend fails', async () => {
    const records: StoredLead[] = [];
    const fetchMock: typeof fetch = async (input) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.includes('turnstile')) {
        return new Response(JSON.stringify({ success: true }), { status: 200 });
      }
      return new Response('Resend outage', { status: 502 });
    };

    const res = await handleContactPost(
      makeRequest(VALID_BODY),
      {
        DB: createMockDb(records),
        TURNSTILE_SECRET_KEY: 'secret',
        RESEND_API_KEY: 're_test',
      },
      { fetchImpl: fetchMock },
    );

    const json = (await res.json()) as { ok: boolean; emailStatus: string };
    expect(res.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.emailStatus).toBe('failed');
    expect(records[0]?.email_status).toBe('failed');
  });
});
