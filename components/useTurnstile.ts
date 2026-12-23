'use client';

import { useEffect, useRef, useState } from 'react';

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

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type UseTurnstileOptions = {
  /** Zavolá se po každém verify(). Bez nastaveného klíče je token null. */
  onVerified: (token: string | null) => void;
  onFailure: () => void;
};

/** Ověření návštěvníka. Skript Cloudflare se načte až při prvním preload() nebo verify(). */
export function useTurnstile({ onVerified, onFailure }: UseTurnstileOptions) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetRef = useRef<string | null>(null);
  const tokenRef = useRef<string | null>(null);
  const waitingRef = useRef(false);
  const failedRef = useRef(false);
  const callbacksRef = useRef({ onVerified, onFailure });

  useEffect(() => {
    callbacksRef.current = { onVerified, onFailure };
  });

  function stopWaiting(): boolean {
    const wasWaiting = waitingRef.current;
    waitingRef.current = false;
    setWaiting(false);
    return wasWaiting;
  }

  useEffect(() => {
    if (!SITE_KEY || !shouldLoad) return;

    function handleFailure() {
      tokenRef.current = null;
      failedRef.current = true;
      if (stopWaiting()) callbacksRef.current.onFailure();
    }

    function renderWidget() {
      if (!window.turnstile || !containerRef.current || widgetRef.current) return;
      try {
        widgetRef.current = window.turnstile.render(containerRef.current, {
          sitekey: SITE_KEY!,
          appearance: 'interaction-only',
          callback: (token: string) => {
            tokenRef.current = token;
            failedRef.current = false;
            if (stopWaiting()) callbacksRef.current.onVerified(token);
          },
          'error-callback': handleFailure,
          'expired-callback': () => {
            tokenRef.current = null;
          },
        });
      } catch {
        handleFailure();
      }
    }

    let script: HTMLScriptElement | null = null;
    if (window.turnstile) {
      renderWidget();
    } else {
      script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
      if (!script) {
        script = document.createElement('script');
        script.src = SCRIPT_SRC;
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener('load', renderWidget);
      script.addEventListener('error', handleFailure);
    }

    return () => {
      script?.removeEventListener('load', renderWidget);
      script?.removeEventListener('error', handleFailure);
      if (window.turnstile && widgetRef.current) {
        try {
          window.turnstile.remove(widgetRef.current);
        } catch {
          /* widget may have been removed already */
        }
      }
      widgetRef.current = null;
      tokenRef.current = null;
    };
  }, [shouldLoad]);

  function verify() {
    if (!SITE_KEY) {
      onVerified(null);
      return;
    }
    if (tokenRef.current) {
      onVerified(tokenRef.current);
      return;
    }
    if (failedRef.current) {
      onFailure();
      return;
    }
    waitingRef.current = true;
    setWaiting(true);
    setShouldLoad(true);
  }

  function reset() {
    tokenRef.current = null;
    if (window.turnstile && widgetRef.current) {
      try {
        window.turnstile.reset(widgetRef.current);
      } catch {
        /* ignore */
      }
    }
  }

  return { containerRef, waiting, verify, reset, preload: () => setShouldLoad(true) };
}
