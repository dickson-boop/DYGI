import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { siteUrl } from '@/lib/site';

/**
 * Fonts: the design intent is Space Grotesk (display) + Inter (body), but
 * `next/font/google` cannot fetch from this build environment (Google Fonts is
 * unreachable). Until the font files are self-hosted (T-04), the same CSS
 * variables resolve to system stacks in globals.css.
 *
 * To switch: add the .woff2 files, then use next/font/local and keep the same
 * --font-inter / --font-grotesk variable names. No component changes needed.
 */

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'DYGI — Helping youth reach greater potential',
    template: '%s | DYGI',
  },
  description:
    'DYGI equips youth with real-world skills through mentorship, technology, and gamified learning experiences.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'DYGI',
    title: 'DYGI — Helping youth reach greater potential',
    description:
      'DYGI equips youth with real-world skills through mentorship, technology, and gamified learning experiences.',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
          Sets the theme before first paint so there is no flash of the wrong mode.
          Saved choice wins; otherwise the OS preference decides.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-navy"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
