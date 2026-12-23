'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { Analytics } from '@vercel/analytics/next';

// Jeden posluchač pro celý web, aby se počítal každý odkaz na e-mail i telefon.
// Odesílá se jen druh kontaktu a stránka, nikdy samotná adresa nebo číslo.
export function SiteAnalytics() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const href = event.target.closest('a')?.getAttribute('href');
      const page = window.location.pathname;
      if (href?.startsWith('mailto:')) track('Kliknutí na e-mail', { stránka: page });
      if (href?.startsWith('tel:')) track('Kliknutí na telefon', { stránka: page });
    }

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return <Analytics />;
}
