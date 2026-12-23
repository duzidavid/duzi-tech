import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { SiteAnalytics } from '@/components/SiteAnalytics';
import { company, formattedAddress } from '@/lib/company';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: `${company.shortName} — ${company.tagline}`,
    template: `%s — ${company.shortName}`,
  },
  description:
    'Vyvíjíme AktAI pro české advokáty. Dalším firmám stavíme AI na míru, napojujeme ji na jejich systémy, radíme s nasazením a školíme týmy.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'cs_CZ',
    url: company.url,
    siteName: company.shortName,
    title: `${company.shortName} — ${company.tagline}`,
    description:
      'Vyvíjíme AI software pro profesionály. Konzultace a školení v oblasti AI pro firmy.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${company.shortName} — ${company.tagline}`,
    description: 'AI software, konzultace a školení pro profesionální týmy.',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#1D9E75',
  width: 'device-width',
  initialScale: 1,
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  url: company.url,
  email: company.email,
  telephone: company.tel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.street,
    postalCode: company.address.zip,
    addressLocality: company.address.city,
    addressCountry: company.address.country,
  },
  identifier: company.ico,
  description: `${company.tagline}. ${formattedAddress}.`,
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="cs" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-white text-slate-900 font-sans antialiased dark:bg-slate-950 dark:text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
