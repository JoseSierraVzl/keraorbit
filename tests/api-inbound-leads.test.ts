import { describe, expect, it } from 'vitest';
import {
  handleInboundLeadsGet,
  handleInboundLeadsPost,
} from '../src/lib/inbound-leads-handler';
import type { D1DatabaseLike } from '../src/types/leads';

const LEAD_ID_1 = '11111111-1111-4111-8111-111111111111';
const LEAD_ID_2 = '22222222-2222-4222-8222-222222222222';

function createMockDb() {
  const rows = [
    {
      id: LEAD_ID_1,
      name: 'Lead One',
      email: 'one@example.com',
      website_or_social: 'https://one.com',
      service_interest: 'web_seo',
      message: null,
      locale: 'en',
      utm_source: null,
      utm_campaign: null,
      email_status: 'sent',
      synced_at: null as string | null,
      created_at: '2026-12-23T01:00:00.000Z',
      updated_at: '2026-12-23T01:00:00.000Z',
      deleted_at: null as string | null,
    },
    {
      id: LEAD_ID_2,
      name: 'Lead Two',
      email: 'two@example.com',
      website_or_social: 'https://two.com',
      service_interest: 'automatizaciones',
      message: null,
      locale: 'es',
      utm_source: null,
      utm_campaign: null,
      email_status: 'sent',
      synced_at: '2026-12-23T00:30:00.000Z',
      created_at: '2026-12-23T00:00:00.000Z',
      updated_at: '2026-12-23T00:30:00.000Z',
      deleted_at: null as string | null,
    },
  ];

  return {
    prepare(sql: string) {
      return {
        bind(...args: unknown[]) {
          return {
            async all() {
              const unsyncedOnly = sql.includes('synced_at IS NULL');
              const filtered = rows.filter(
                (r) => r.deleted_at === null && (!unsyncedOnly || r.synced_at === null),
              );
              return { results: filtered };
            },
            async run() {
              const now = String(args[0]);
              const ids = args.slice(2).map(String);
              let changes = 0;
              for (const row of rows) {
                if (ids.includes(row.id) && row.deleted_at === null) {
                  row.synced_at = now;
                  changes += 1;
                }
              }
              return { success: true, meta: { changes } };
            },
          };
        },
      };
    },
  } as unknown as D1DatabaseLike;
}

describe('/api/inbound-leads handler', () => {
  const TOKEN = 'super-secret-sync-token';

  it('returns 401 when authorization header is missing or invalid', async () => {
    const db = createMockDb();
    const missingRes = await handleInboundLeadsGet(
      new Request('https://keraorbit.com/api/inbound-leads'),
      { DB: db, INBOUND_SYNC_TOKEN: TOKEN },
    );
    expect(missingRes.status).toBe(401);

    const wrongRes = await handleInboundLeadsGet(
      new Request('https://keraorbit.com/api/inbound-leads', {
        headers: { Authorization: 'Bearer wrong-token' },
      }),
      { DB: db, INBOUND_SYNC_TOKEN: TOKEN },
    );
    expect(wrongRes.status).toBe(401);
  });

  it('returns unsynced leads when authorized with valid Bearer token', async () => {
    const db = createMockDb();
    const res = await handleInboundLeadsGet(
      new Request('https://keraorbit.com/api/inbound-leads?unsynced=true', {
        headers: { Authorization: `Bearer ${TOKEN}` },
      }),
      { DB: db, INBOUND_SYNC_TOKEN: TOKEN },
    );

    const json = (await res.json()) as { ok: boolean; leads: Array<{ id: string }> };
    expect(res.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.leads.map((l) => l.id)).toEqual([LEAD_ID_1]);
  });

  it('marks leads as synced via POST', async () => {
    const db = createMockDb();
    const res = await handleInboundLeadsPost(
      new Request('https://keraorbit.com/api/inbound-leads', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ids: [LEAD_ID_1] }),
      }),
      { DB: db, INBOUND_SYNC_TOKEN: TOKEN },
    );

    const json = (await res.json()) as { ok: boolean; syncedCount: number };
    expect(res.status).toBe(200);
    expect(json.ok).toBe(true);
    expect(json.syncedCount).toBe(1);
  });
});
