import { describe, expect, it } from 'vitest';
import { contactPayloadSchema } from '../src/lib/contact-schema';
import {
  escapeHtml,
  extractBearerToken,
  sanitizeEmailHeader,
  timingSafeEqualString,
} from '../src/lib/security';

describe('security helpers', () => {
  it('escapes HTML special characters', () => {
    expect(escapeHtml(`<script>"alert('x')&</script>`)).toBe(
      '&lt;script&gt;&quot;alert(&#39;x&#39;)&amp;&lt;/script&gt;',
    );
  });

  it('strips CR and LF from email headers', () => {
    expect(sanitizeEmailHeader("Alice\r\nBcc: evil@example.com")).toBe(
      'Alice Bcc: evil@example.com',
    );
  });

  it('compares tokens in constant time', () => {
    expect(timingSafeEqualString('secret-token-123', 'secret-token-123')).toBe(true);
    expect(timingSafeEqualString('secret-token-123', 'secret-token-124')).toBe(false);
    expect(timingSafeEqualString('short', 'much-longer-token')).toBe(false);
  });

  it('extracts Bearer tokens accurately', () => {
    expect(extractBearerToken('Bearer abc123')).toBe('abc123');
    expect(extractBearerToken('bearer xyz')).toBe('xyz');
    expect(extractBearerToken('Basic abc123')).toBeNull();
    expect(extractBearerToken(null)).toBeNull();
  });
});

describe('contactPayloadSchema', () => {
  const validPayload = {
    name: '  Rivera Dental  ',
    email: 'INFO@RiveraDental.com',
    website_or_social: 'https://riveradental.com',
    service_interest: 'otro' as const,
    locale: 'es' as const,
    turnstile_token: 'test-token',
  };

  it('normalizes email to lowercase and accepts all 4 service_interest options', () => {
    for (const service of ['web_seo', 'automatizaciones', 'redes_ia', 'otro'] as const) {
      const parsed = contactPayloadSchema.safeParse({
        ...validPayload,
        service_interest: service,
      });
      expect(parsed.success).toBe(true);
      if (parsed.success) {
        expect(parsed.data.email).toBe('info@riveradental.com');
        expect(parsed.data.name).toBe('Rivera Dental');
      }
    }
  });

  it('rejects unexpected extra fields', () => {
    const parsed = contactPayloadSchema.safeParse({
      ...validPayload,
      isAdmin: true,
    });
    expect(parsed.success).toBe(false);
  });

  it('enforces max message length of 1000 characters', () => {
    const parsed = contactPayloadSchema.safeParse({
      ...validPayload,
      message: 'a'.repeat(1001),
    });
    expect(parsed.success).toBe(false);
  });
});
