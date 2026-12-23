import type { Redis } from '@upstash/redis';

const ALLOWED_ORIGINS = [
  'https://duzi.tech',
  'https://www.duzi.tech',
  'http://localhost:3000',
  // Náhledová nasazení na Vercelu, aby šlo formuláře vyzkoušet před zveřejněním.
  ...(process.env.VERCEL_ENV === 'preview'
    ? [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL]
        .filter(Boolean)
        .map((host) => `https://${host}`)
    : []),
];

export function getClientIp(req: Request): string {
  const vercelForwarded = req.headers.get('x-vercel-forwarded-for');
  if (vercelForwarded) return vercelForwarded.split(',')[0].trim();

  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp;

  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const ips = forwarded.split(',').map((s) => s.trim()).filter(Boolean);
    if (ips.length > 0) return ips[ips.length - 1];
  }

  return 'unknown';
}

export function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get('origin');
  if (origin) return ALLOWED_ORIGINS.includes(origin);
  const referer = req.headers.get('referer');
  if (referer) return ALLOWED_ORIGINS.some((o) => referer.startsWith(o + '/') || referer === o);
  return false;
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.error('[turnstile] TURNSTILE_SECRET_KEY not set');
    return false;
  }

  const body = new URLSearchParams();
  body.append('secret', secret);
  body.append('response', token);
  body.append('remoteip', ip);

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.error('[turnstile] verify failed:', err instanceof Error ? err.name : 'unknown');
    return false;
  }
}

/** Bez nastaveného tajného klíče (místní vývoj) se ověření přeskakuje. */
export async function checkTurnstile(
  token: unknown,
  ip: string,
): Promise<'ok' | 'verification_required' | 'verification_failed'> {
  if (!process.env.TURNSTILE_SECRET_KEY) return 'ok';
  if (typeof token !== 'string' || !token) return 'verification_required';
  return (await verifyTurnstile(token, ip)) ? 'ok' : 'verification_failed';
}

/** Zvýší počítadlo a vrátí true, dokud se počet v daném okně vejde do limitu. */
export async function withinLimit(
  redis: Redis,
  key: string,
  limit: number,
  windowSeconds: number,
): Promise<boolean> {
  const count = await redis.incr(key);
  if (count === 1) await redis.expire(key, windowSeconds);
  return count <= limit;
}
