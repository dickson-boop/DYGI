'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ThemeToggle';

/**
 * Header nav per build-kit comp (Main.dc.html): flat uppercase nav in Tektur
 * plus an orange "Contact us" cut button. Dark-first.
 */
const nav = [
  { label: 'Programs', href: '/programs' },
  { label: 'DYGI Drive', href: '/dygi-drive' },
  { label: 'Locations', href: '/locations' },
  { label: 'About', href: '/about-dygi' },
  { label: 'Events', href: '/events' },
  { label: 'Donate', href: '/donate' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="flex min-h-[72px] w-full flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3 lg:px-[clamp(20px,3vw,64px)] 2xl:min-h-[80px]">
        <Link href="/" aria-label="DYGI home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-horizontal-solid-wordmark.svg"
            alt="DYGI"
            className="logo-on-dark block h-10 w-auto 2xl:h-11"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-horizontal-solid-wordmark-light.svg"
            alt="DYGI"
            className="logo-on-light block h-10 w-auto 2xl:h-11"
          />
        </Link>

        <nav
          aria-label="Main"
          className="hidden flex-1 items-center justify-center gap-4 font-label text-[15px] font-medium uppercase tracking-[0.04em] lg:flex xl:gap-7 2xl:text-[16px]"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className="inline-flex min-h-11 items-center px-0.5 text-ink transition-colors hover:text-accent-ink aria-[current=page]:text-accent-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link
            href="/contact-dygi"
            className="hidden font-label text-[13px] uppercase tracking-[0.06em] text-ink/70 transition-colors hover:text-accent-ink xl:inline-flex"
          >
            Contact
          </Link>
          <Link
            href="/dygi-drive"
            className="cut bg-accent px-6 py-3 font-label text-[15px] font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
          >
            Book the Drive
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="ml-auto flex h-11 w-11 items-center justify-center border border-line text-ink lg:hidden"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            {open ? (
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-canvas lg:hidden">
          <nav aria-label="Mobile" className="px-5 py-4">
            <ul className="space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block min-h-11 px-1 py-3 font-label text-2xl font-semibold uppercase text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="font-label text-xs uppercase tracking-[0.08em] text-muted">Theme</span>
              <ThemeToggle />
            </div>
            <Link
              href="/dygi-drive"
              onClick={() => setOpen(false)}
              className="cut mt-3 flex min-h-12 items-center justify-center bg-accent px-6 py-3 font-label text-sm font-bold uppercase tracking-[0.06em] text-[#0B0B0C]"
            >
              Book the Drive
            </Link>
            <Link
              href="/contact-dygi"
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-11 items-center justify-center border border-line px-6 py-3 font-label text-sm font-bold uppercase tracking-[0.06em] text-ink"
            >
              Contact us
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

