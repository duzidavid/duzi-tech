'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Container } from './Container';
import { SectionHeading } from './SectionHeading';
import { primaryButton } from './buttonStyles';
import { demoSamples, type AnalysisResult, type DemoSample } from '@/lib/demoSamples';

declare global {
  interface Window {
    turnstile?: {
      render: (
        selector: string | HTMLElement,
        options: {
          sitekey: string;
          callback?: (token: string) => void;
          'error-callback'?: () => void;
          'expired-callback'?: () => void;
          appearance?: 'always' | 'execute' | 'interaction-only';
          size?: 'normal' | 'compact' | 'invisible';
        },
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
      execute: (widgetId: string) => void;
    };
  }
}

const MAX_INPUT_LENGTH = 500;
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const DEFAULT_ERROR = 'Něco se nepodařilo. Zkuste to prosím znovu za chvíli.';
const VERIFICATION_ERROR = 'Ověření se nepodařilo. Obnovte prosím stránku a zkuste to znovu.';

function messageForError(code: string | undefined): string {
  switch (code) {
    case 'rate_limited':
      return 'Přesáhli jste limit požadavků. Zkuste to za hodinu.';
    case 'daily_limit_exceeded':
      return 'Demo dnes vyčerpáno. Zkuste prosím zítra.';
    case 'too_long':
      return 'Text je příliš dlouhý. Zkraťte ho prosím pod 500 znaků.';
    default:
      return DEFAULT_ERROR;
  }
}

export function AiDemo() {
  const [input, setInput] = useState(demoSamples[0].text);
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(demoSamples[0].result);
  const [error, setError] = useState<string | null>(null);
  const [waitingForToken, setWaitingForToken] = useState(false);

  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [shouldLoadTurnstile, setShouldLoadTurnstile] = useState(false);
  const turnstileWidgetRef = useRef<string | null>(null);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !shouldLoadTurnstile) return;

    const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

    function handleTurnstileFailure() {
      setTurnstileToken(null);
      setWaitingForToken((waiting) => {
        if (waiting) setError(VERIFICATION_ERROR);
        return false;
      });
    }

    function renderWidget() {
      if (!window.turnstile || !turnstileContainerRef.current || turnstileWidgetRef.current) return;
      try {
        turnstileWidgetRef.current = window.turnstile.render(turnstileContainerRef.current, {
          sitekey: TURNSTILE_SITE_KEY!,
          appearance: 'interaction-only',
          callback: (token: string) => setTurnstileToken(token),
          'error-callback': handleTurnstileFailure,
          'expired-callback': () => setTurnstileToken(null),
        });
      } catch {
        handleTurnstileFailure();
      }
    }

    if (window.turnstile) {
      renderWidget();
      return;
    }

    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
    script.addEventListener('load', renderWidget);
    script.addEventListener('error', handleTurnstileFailure);

    return () => {
      script?.removeEventListener('load', renderWidget);
      script?.removeEventListener('error', handleTurnstileFailure);
      if (window.turnstile && turnstileWidgetRef.current) {
        try {
          window.turnstile.remove(turnstileWidgetRef.current);
        } catch {
          /* widget may have been removed already */
        }
        turnstileWidgetRef.current = null;
      }
    };
  }, [shouldLoadTurnstile]);

  function resetTurnstile() {
    if (window.turnstile && turnstileWidgetRef.current) {
      try {
        window.turnstile.reset(turnstileWidgetRef.current);
      } catch {
        /* ignore */
      }
    }
    setTurnstileToken(null);
  }

  const tooLong = input.length > MAX_INPUT_LENGTH;
  const busy = loading || waitingForToken;
  const canSubmit = input.trim().length > 0 && !tooLong && !busy;
  const activeSample = demoSamples.find((sample) => sample.text === input);
  const showsSampleResult = Boolean(result && activeSample?.result === result);

  function handlePickSample(sample: DemoSample) {
    setInput(sample.text);
    setResult(sample.result);
    setError(null);
  }

  function handleInputChange(value: string) {
    setInput(value);
    setResult(null);
    setError(null);
  }

  function handleAnalyze() {
    if (!canSubmit) return;
    setError(null);
    setResult(null);
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setShouldLoadTurnstile(true);
      setWaitingForToken(true);
      return;
    }
    void analyze();
  }

  useEffect(() => {
    if (!waitingForToken || !turnstileToken) return;
    setWaitingForToken(false);
    void analyze();
    // Odeslání spouští jen příchod tokenu, na který uživatel po kliknutí čeká.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [waitingForToken, turnstileToken]);

  async function analyze() {
    setLoading(true);
    try {
      const res = await fetch('/api/ai-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input, website: honeypot, turnstileToken }),
      });
      const data: { error?: string } & Partial<AnalysisResult> = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(messageForError(data.error));
        return;
      }
      if (
        typeof data.mainIdea !== 'string' ||
        !Array.isArray(data.actions) ||
        !Array.isArray(data.risks)
      ) {
        setError(DEFAULT_ERROR);
        return;
      }
      setResult({ mainIdea: data.mainIdea, actions: data.actions, risks: data.risks });
    } catch {
      setError(DEFAULT_ERROR);
    } finally {
      setLoading(false);
      resetTurnstile();
    }
  }

  const label = 'text-sm font-semibold text-brand-dark dark:text-brand-light';
  const card = 'rounded-[14px] border bg-white p-6 dark:bg-slate-900';
  const list = 'mt-2 list-disc space-y-1.5 pl-5 text-slate-900 dark:text-slate-50';

  return (
    <section
      id="ai-v-praxi"
      className="border-t border-slate-200 py-16 lg:py-24 dark:border-slate-800"
    >
      <Container>
        <SectionHeading
          eyebrow="AI v praxi"
          title="Vyzkoušejte si"
          description="Vyberte ukázku nebo vložte vlastní text. AI z něj vytáhne to hlavní, další kroky a rizika."
        />

        <div className="mt-8 flex flex-wrap gap-2.5">
          {demoSamples.map((sample) => {
            const active = sample === activeSample;
            return (
              <button
                key={sample.name}
                type="button"
                onClick={() => handlePickSample(sample)}
                disabled={busy}
                aria-pressed={active}
                className={`min-h-[44px] rounded-full border px-4 text-[0.9375rem] font-medium text-slate-900 transition-colors hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60 dark:text-slate-50 ${
                  active ? 'border-brand bg-brand/10 dark:bg-brand/20' : 'border-slate-400 dark:border-slate-600'
                }`}
              >
                {sample.name}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div
            className={`relative flex flex-col transition-shadow focus-within:ring-2 ${card} ${
              tooLong
                ? 'border-red-400 focus-within:ring-red-500/20 dark:border-red-500/70'
                : 'border-slate-200 focus-within:border-brand focus-within:ring-brand/20 dark:border-slate-800'
            }`}
          >
            <label htmlFor="ai-demo-input" className={label}>
              Váš text
            </label>
            <textarea
              id="ai-demo-input"
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              onFocus={() => setShouldLoadTurnstile(true)}
              readOnly={busy}
              placeholder="Sem vložte text k analýze…"
              className="mt-2 min-h-[340px] w-full flex-1 resize-none bg-transparent text-[1.0625rem] leading-relaxed text-slate-900 placeholder:text-slate-500 focus:outline-none sm:min-h-[220px] dark:text-slate-50 dark:placeholder:text-slate-400"
            />
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span
                className={`text-sm tabular-nums ${
                  tooLong ? 'font-medium text-red-600 dark:text-red-400' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {input.length} / {MAX_INPUT_LENGTH} znaků
              </span>
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={!canSubmit}
                className={`${primaryButton} min-w-[142px] disabled:cursor-not-allowed disabled:opacity-60`}
              >
                {waitingForToken ? 'Ověřuji…' : loading ? 'Analyzuji…' : 'Analyzovat'}
              </button>
            </div>
          </div>

          <div
            aria-live="polite"
            aria-busy={busy}
            className={`min-h-[340px] border-slate-200 dark:border-slate-800 ${card}`}
          >
            {busy && (
              <div className="space-y-6">
                <p className={label}>{waitingForToken ? 'Ověřuji, že nejste robot' : 'AI čte váš text'}</p>
                {['w-full', 'w-4/5', 'w-3/4'].map((width) => (
                  <div
                    key={width}
                    aria-hidden="true"
                    className={`h-4 animate-pulse rounded bg-slate-200 dark:bg-slate-800 ${width}`}
                  />
                ))}
              </div>
            )}

            {!busy && error && (
              <p className="text-red-700 dark:text-red-400" role="alert">
                {error}
              </p>
            )}

            {!busy && !error && !result && (
              <>
                <p className={label}>Výsledek</p>
                <p className="mt-2 text-lg text-slate-900 dark:text-slate-50">
                  Klikněte na Analyzovat a výsledek se objeví tady.
                </p>
              </>
            )}

            {!busy && result && (
              <>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className={label}>Hlavní myšlenka</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {showsSampleResult ? 'Připravená ukázka' : 'Vytvořila AI'}
                  </p>
                </div>
                <p className="mt-2 border-b border-slate-200 pb-5 text-lg font-medium leading-normal text-slate-900 dark:border-slate-800 dark:text-slate-50">
                  {result.mainIdea}
                </p>
                {result.actions.length > 0 && (
                  <>
                    <p className={`mt-5 ${label}`}>Další kroky</p>
                    <ul className={list}>
                      {result.actions.map((action, i) => (
                        <li key={i}>{action}</li>
                      ))}
                    </ul>
                  </>
                )}
                {result.risks.length > 0 && (
                  <>
                    <p className="mt-5 text-sm font-semibold text-amber-800 dark:text-amber-400">Rizika</p>
                    <ul className={list}>
                      {result.risks.map((risk, i) => (
                        <li key={i}>{risk}</li>
                      ))}
                    </ul>
                  </>
                )}
              </>
            )}
          </div>
        </div>

        <div ref={turnstileContainerRef} className="mt-4 flex justify-center empty:hidden" />

        <p className="mt-5 max-w-[52em] text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          Text zpracuje model Claude od společnosti Anthropic. My ho neukládáme. Nevkládejte prosím
          osobní ani důvěrné údaje.{' '}
          <Link href="/ochrana-osobnich-udaju" className="underline underline-offset-4">
            Jak s údaji zacházíme
          </Link>
        </p>
      </Container>
    </section>
  );
}
