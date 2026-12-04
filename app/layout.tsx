import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MobileActionBar } from '@/components/MobileActionBar';
import { siteUrl } from '@/lib/site';

/**
 * Self-hosted fonts (build-kit): Anton (display), Tektur (labels, variable
 * 500–700), Inter (body, variable 400–600). No third-party requests, no FOUT
 * from a remote stylesheet, and Inter gets a metric-adjusted Arial fallback so
 * the swap does not shift layout.
 */
const anton = localFont({
  src: './fonts/anton-400.woff2',
  weight: '400',
  style: 'normal',
  variable: '--font-anton',
  display: 'swap',
  adjustFontFallback: false,
});

const tektur = localFont({
  src: './fonts/tektur-variable.woff2',
  weight: '500 700',
  style: 'normal',
  variable: '--font-tektur',
  display: 'swap',
  adjustFontFallback: false,
});

const inter = localFont({
  src: './fonts/inter-variable.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-inter',
  display: 'swap',
  adjustFontFallback: 'Arial',
});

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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anton.variable} ${tektur.variable} ${inter.variable}`}
    >
      <head>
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
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-[#0B0B0C]"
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
