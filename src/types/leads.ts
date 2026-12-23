import type { Locale, ServiceInterest } from './i18n';

export interface D1PreparedStatementLike {
  bind(...values: unknown[]): {
    run(): Promise<{ success: boolean; meta: { changes?: number } }>;
    all<T = unknown>(): Promise<{ results: T[] }>;
  };
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export type EmailStatus = 'pending' | 'sent' | 'failed';

export interface InboundLeadRow {
  id: string;
  name: string;
  email: string;
  website_or_social: string;
  service_interest: ServiceInterest;
  message: string | null;
  locale: Locale;
  utm_source: string | null;
  utm_campaign: string | null;
  email_status: EmailStatus;
  synced_at: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface CreateLeadInput {
  name: string;
  email: string;
  website_or_social: string;
  service_interest: ServiceInterest;
  message?: string;
  locale: Locale;
  utm_source?: string;
  utm_campaign?: string;
}
