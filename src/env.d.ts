/// <reference types="astro/client" />

declare module 'cloudflare:workers' {
  export const env: {
    DB: import('./types/leads').D1DatabaseLike;
    TURNSTILE_SECRET_KEY?: string;
    RESEND_API_KEY?: string;
    INBOUND_SYNC_TOKEN?: string;
    TURNSTILE_ALLOWED_HOSTNAMES?: string;
  };
}
