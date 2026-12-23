import { z } from 'zod';

export const MAX_PAYLOAD_BYTES = 16 * 1024;

export const contactPayloadSchema = z
  .object({
    name: z.string().trim().min(1).max(120),
    email: z
      .email()
      .trim()
      .max(254)
      .transform((value) => value.toLowerCase()),
    website_or_social: z.string().trim().min(2).max(300),
    service_interest: z.enum(['web_seo', 'automatizaciones', 'redes_ia', 'otro']),
    message: z
      .string()
      .trim()
      .max(1000)
      .optional()
      .transform((value) => (value && value.length > 0 ? value : undefined)),
    locale: z.enum(['en', 'es']),
    utm_source: z
      .string()
      .trim()
      .max(120)
      .optional()
      .transform((value) => (value && value.length > 0 ? value : undefined)),
    utm_campaign: z
      .string()
      .trim()
      .max(120)
      .optional()
      .transform((value) => (value && value.length > 0 ? value : undefined)),
    turnstile_token: z.string().trim().min(1).max(2048),
  })
  .strict();

export type ValidatedContactPayload = z.infer<typeof contactPayloadSchema>;

export const markSyncedSchema = z
  .object({
    ids: z.array(z.uuid()).min(1).max(100),
  })
  .strict();
