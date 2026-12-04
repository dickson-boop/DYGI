import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MobileActionBar } from '@/components/MobileActionBar';
import { siteUrl } from '@/lib/site';

/**
 * Fonts load from Google Fonts via <link> exactly as the build-kit comps do
 * (Anton / Tektur / Inter). Self-hosting the .woff2 files is a later step;
 * swapping to next/font/local requires no component changes.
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Tektur:wght@500;700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        {/*
          Dark is the brand default; only an explicit "light" choice flips it.
          Runs before paint so there is no flash.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('light',t==='light');}catch(e){}})();",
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
        <MobileActionBar />
      </body>
    </html>
  );
}
