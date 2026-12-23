import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { Redis } from '@upstash/redis';
import { checkTurnstile, getClientIp, isAllowedOrigin, withinLimit } from '@/lib/requestGuards';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_INPUT_LENGTH = 500;
const PER_IP_LIMIT = 3;
const PER_IP_WINDOW_SECONDS = 3600;
const DAILY_GLOBAL_LIMIT = 500;
const DAILY_WINDOW_SECONDS = 86400;

const SYSTEM_PROMPT = `Jsi asistent pro analýzu krátkých českých textů (smlouvy, e-maily, zápisy z porad). Vrať VŽDY pouze validní JSON objekt v tomto formátu, bez markdown bloků, bez komentářů, bez preambule:

{
  "mainIdea": "jedna věta, max 25 slov",
  "actions": ["akční krok 1", "akční krok 2", "akční krok 3"],
  "risks": ["riziko 1", "riziko 2"]
}

Pravidla:
- mainIdea: jedna věta v češtině, srozumitelná, neutrální tón
- actions: 2 až 4 položky, každá max 15 slov, konkrétní a vykonatelné
- risks: 1 až 3 položky, každá max 15 slov, faktická rizika nebo nejasnosti
- Pokud text neobsahuje akční kroky nebo rizika, vrať prázdné pole []
- Žádný text mimo JSON objekt`;

export async function POST(req: Request) {
  try {
    if (!isAllowedOrigin(req)) {
      return NextResponse.json({ error: 'forbidden' }, { status: 403 });
    }

    const redis = Redis.fromEnv();
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const { text, website, turnstileToken } = await req.json();

    if (typeof website === 'string' && website.length > 0) {
      return NextResponse.json({
        mainIdea: 'Analýza dokončena.',
        actions: [],
        risks: [],
      });
    }

    if (typeof text !== 'string' || !text.trim()) {
      return NextResponse.json({ error: 'invalid_input' }, { status: 400 });
    }
    if (text.length > MAX_INPUT_LENGTH) {
      return NextResponse.json({ error: 'too_long' }, { status: 400 });
    }

    const ip = getClientIp(req);

    const verification = await checkTurnstile(turnstileToken, ip);
    if (verification !== 'ok') {
      return NextResponse.json({ error: verification }, { status: 403 });
    }

    if (!(await withinLimit(redis, `duzi-tech:ai-demo:${ip}`, PER_IP_LIMIT, PER_IP_WINDOW_SECONDS))) {
      return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
    }

    const today = new Date().toISOString().slice(0, 10);
    const globalKey = `duzi-tech:ai-demo:global:${today}`;
    if (!(await withinLimit(redis, globalKey, DAILY_GLOBAL_LIMIT, DAILY_WINDOW_SECONDS))) {
      return NextResponse.json({ error: 'daily_limit_exceeded' }, { status: 429 });
    }

    const response = await anthropic.messages.create(
      {
        model: 'claude-haiku-5-5',
        // Limit zahrnuje i přemýšlení modelu, nejen samotnou odpověď.
        max_tokens: 2000,
        output_config: { effort: 'low' },
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: text }],
      },
      { timeout: 8000 },
    );

    // Před textem může být blok s přemýšlením, proto se nebere první blok.
    const block = response.content.find((b): b is Anthropic.TextBlock => b.type === 'text');
    if (response.stop_reason === 'refusal' || !block) {
      return NextResponse.json({ error: 'unexpected_response' }, { status: 500 });
    }

    const cleaned = block.text.trim().replace(/^```json\s*|```$/g, '').trim();

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      return NextResponse.json({ error: 'invalid_format' }, { status: 500 });
    }

    if (
      typeof parsed.mainIdea !== 'string' ||
      !Array.isArray(parsed.actions) ||
      !Array.isArray(parsed.risks)
    ) {
      return NextResponse.json({ error: 'invalid_format' }, { status: 500 });
    }

    return NextResponse.json({
      mainIdea: parsed.mainIdea,
      actions: parsed.actions.slice(0, 4),
      risks: parsed.risks.slice(0, 3),
    });
  } catch (err) {
    console.error('[ai-demo] error:', err instanceof Error ? err.name : 'unknown');
    return NextResponse.json({ error: 'server_error' }, { status: 500 });
  }
}
