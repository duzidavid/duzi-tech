import { NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';
import { company } from '@/lib/company';
import { validateInquiry } from '@/lib/inquiry';
import { checkTurnstile, getClientIp, isAllowedOrigin, withinLimit } from '@/lib/requestGuards';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PER_IP_LIMIT = 5;
const DAILY_GLOBAL_LIMIT = 100;

export async function POST(req: Request) {
  try {
    if (!isAllowedOrigin(req)) {
      return NextResponse.json({ error: 'forbidden' }, { status: 403 });
    }

    const body: unknown = await req.json().catch(() => null);
    if (typeof body !== 'object' || body === null) {
      return NextResponse.json({ error: 'invalid_input' }, { status: 400 });
    }
    const input = body as Record<string, unknown>;

    // Skryté pole vyplní jen robot. Dostane úspěch, ale nic se neodešle.
    if (typeof input.website === 'string' && input.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const { inquiry, errors } = validateInquiry(input);
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: 'invalid_input' }, { status: 400 });
    }

    const ip = getClientIp(req);
    const verification = await checkTurnstile(input.turnstileToken, ip);
    if (verification !== 'ok') {
      return NextResponse.json({ error: verification }, { status: 403 });
    }

    const redis = Redis.fromEnv();
    const today = new Date().toISOString().slice(0, 10);
    if (
      !(await withinLimit(redis, `duzi-tech:poptavka:${ip}`, PER_IP_LIMIT, 3600)) ||
      !(await withinLimit(redis, `duzi-tech:poptavka:global:${today}`, DAILY_GLOBAL_LIMIT, 86400))
    ) {
      return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Web duzi.tech <noreply@aktai.cz>',
        to: company.email,
        reply_to: inquiry.email,
        subject: `Poptávka z webu: ${inquiry.topic} (${inquiry.name})`,
        text: [
          `Služba: ${inquiry.topic}`,
          `Jméno: ${inquiry.name}`,
          `E-mail: ${inquiry.email}`,
          `Telefon: ${inquiry.phone || 'neuveden'}`,
          '',
          inquiry.message,
        ].join('\n'),
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      console.error('[poptavka] resend failed status:', res.status);
      return NextResponse.json({ error: 'send_failed' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[poptavka] error:', err instanceof Error ? err.name : 'unknown');
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}
