-- Initial schema for KeraOrbit inbound leads (Cloudflare D1 / SQLite)
-- Matches docs/DATABASE.md

CREATE TABLE IF NOT EXISTS inbound_leads (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  website_or_social TEXT NOT NULL,
  service_interest TEXT NOT NULL CHECK (service_interest IN ('web_seo', 'automatizaciones', 'redes_ia', 'otro')),
  message TEXT,
  locale TEXT NOT NULL CHECK (locale IN ('en', 'es')),
  utm_source TEXT,
  utm_campaign TEXT,
  email_status TEXT NOT NULL DEFAULT 'pending' CHECK (email_status IN ('pending', 'sent', 'failed')),
  synced_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_inbound_leads_email ON inbound_leads (email);
CREATE INDEX IF NOT EXISTS idx_inbound_leads_synced_at ON inbound_leads (synced_at);
CREATE INDEX IF NOT EXISTS idx_inbound_leads_created_at ON inbound_leads (created_at);
