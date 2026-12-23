const TURNSTILE_SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export interface VerifyTurnstileParams {
  secretKey: string;
  token: string;
  remoteIp?: string | null;
  allowedHostnames?: string[];
  fetchImpl?: typeof fetch;
}

export interface VerifyTurnstileResult {
  ok: boolean;
}

interface TurnstileApiResponse {
  success?: boolean;
  hostname?: string;
}

export async function verifyTurnstileToken({
  secretKey,
  token,
  remoteIp,
  allowedHostnames = [],
  fetchImpl = fetch,
}: VerifyTurnstileParams): Promise<VerifyTurnstileResult> {
  if (!secretKey || !token || token.length > 2048) {
    return { ok: false };
  }

  const form = new URLSearchParams({
    secret: secretKey,
    response: token,
  });

  if (remoteIp) {
    form.set('remoteip', remoteIp);
  }

  try {
    const response = await fetchImpl(TURNSTILE_SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      return { ok: false };
    }

    const result = (await response.json()) as TurnstileApiResponse;
    if (result.success !== true) {
      return { ok: false };
    }

    if (allowedHostnames.length > 0) {
      const hostname = result.hostname?.trim().toLowerCase() ?? '';
      if (!allowedHostnames.includes(hostname)) {
        return { ok: false };
      }
    }

    return { ok: true };
  } catch {
    return { ok: false };
  }
}
