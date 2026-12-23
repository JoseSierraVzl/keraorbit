import type { CreateLeadInput, D1DatabaseLike, EmailStatus, InboundLeadRow } from '../types/leads';

export async function insertInboundLead(
  db: D1DatabaseLike,
  input: CreateLeadInput,
): Promise<InboundLeadRow> {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  await db
    .prepare(
      `INSERT INTO inbound_leads (
        id, name, email, website_or_social, service_interest,
        message, locale, utm_source, utm_campaign,
        email_status, synced_at, created_at, updated_at, deleted_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', NULL, ?, ?, NULL)`,
    )
    .bind(
      id,
      input.name,
      input.email,
      input.website_or_social,
      input.service_interest,
      input.message ?? null,
      input.locale,
      input.utm_source ?? null,
      input.utm_campaign ?? null,
      now,
      now,
    )
    .run();

  return {
    id,
    name: input.name,
    email: input.email,
    website_or_social: input.website_or_social,
    service_interest: input.service_interest,
    message: input.message ?? null,
    locale: input.locale,
    utm_source: input.utm_source ?? null,
    utm_campaign: input.utm_campaign ?? null,
    email_status: 'pending',
    synced_at: null,
    created_at: now,
    updated_at: now,
    deleted_at: null,
  };
}

export async function updateLeadEmailStatus(
  db: D1DatabaseLike,
  id: string,
  status: EmailStatus,
): Promise<void> {
  const now = new Date().toISOString();

  await db
    .prepare('UPDATE inbound_leads SET email_status = ?, updated_at = ? WHERE id = ?')
    .bind(status, now, id)
    .run();
}

export interface ListLeadsOptions {
  unsyncedOnly: boolean;
  limit: number;
}

export async function listInboundLeads(
  db: D1DatabaseLike,
  options: ListLeadsOptions,
): Promise<InboundLeadRow[]> {
  const safeLimit = Math.min(Math.max(Math.trunc(options.limit), 1), 100);

  const sql = options.unsyncedOnly
    ? `SELECT id, name, email, website_or_social, service_interest, message, locale,
              utm_source, utm_campaign, email_status, synced_at, created_at, updated_at, deleted_at
       FROM inbound_leads
       WHERE deleted_at IS NULL AND synced_at IS NULL
       ORDER BY created_at DESC
       LIMIT ?`
    : `SELECT id, name, email, website_or_social, service_interest, message, locale,
              utm_source, utm_campaign, email_status, synced_at, created_at, updated_at, deleted_at
       FROM inbound_leads
       WHERE deleted_at IS NULL
       ORDER BY created_at DESC
       LIMIT ?`;

  const result = await db.prepare(sql).bind(safeLimit).all<InboundLeadRow>();
  return result.results;
}

export async function markLeadsSynced(db: D1DatabaseLike, ids: string[]): Promise<number> {
  if (ids.length === 0) return 0;

  const safeIds = ids.slice(0, 100);
  const now = new Date().toISOString();
  const placeholders = safeIds.map(() => '?').join(', ');

  const result = await db
    .prepare(
      `UPDATE inbound_leads
       SET synced_at = ?, updated_at = ?
       WHERE deleted_at IS NULL AND id IN (${placeholders})`,
    )
    .bind(now, now, ...safeIds)
    .run();

  return result.meta.changes ?? 0;
}
