'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/ThemeToggle';

/**
 * Primary navigation — spec/design.md §1: 5 groups + 2 buttons.
 * Desktop uses hover/focus-within dropdowns; mobile uses a full-width panel
 * with 44px+ targets. Donate is always visible.
 */
type NavItem = {
  label: string;
  href: string;
  children?: Array<{ label: string; href: string }>;
};

const nav: NavItem[] = [
  {
    label: 'Programs',
    href: '/programs',
    children: [
      { label: 'Academies', href: '/programs/academies' },
      { label: 'Bootcamps', href: '/programs/bootcamps' },
      { label: 'Locations', href: '/locations' },
    ],
  },
  { label: 'DYGI Drive', href: '/dygi-drive' },
  { label: 'Store', href: '/store' },
  {
    label: 'Get Involved',
    href: '/get-involved',
    children: [
      { label: 'Donate', href: '/donate' },
      { label: 'Sponsor', href: '/get-involved' },
      { label: 'Volunteer', href: '/volunteer' },
      { label: 'Partner with us', href: '/partner' },
    ],
  },
  {
    label: 'About',
    href: '/about-dygi',
    children: [
      { label: 'Mission & Impact', href: '/about-dygi' },
      { label: 'Team', href: '/dygi-team' },
      { label: 'News', href: '/newsletter' },
      { label: 'Events', href: '/events' },
    ],
  },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link href="/" className="mr-2 font-display text-lg font-bold tracking-tight">
          DYGI
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-1 lg:flex">
          {nav.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium hover:bg-line/60"
              >
                {item.label}
                {item.children ? <span aria-hidden="true">▾</span> : null}
              </Link>
              {item.children ? (
                <div className="invisible absolute left-0 top-full min-w-56 rounded-xl border border-line bg-surface p-2 opacity-0 shadow-card transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={`${child.href}-${child.label}`}
                      href={child.href}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-line/60"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link
            href="/contact-dygi"
            className="rounded-lg border border-line px-4 py-2 text-sm font-semibold hover:bg-line/60"
          >
            Contact
          </Link>
          <Link
            href="/donate"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
          >
            Donate
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="ml-auto min-h-11 rounded-lg border border-line px-4 py-2 text-sm font-semibold lg:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line lg:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-4 py-4">
            <ul className="space-y-1">
              {nav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block min-h-11 rounded-lg px-3 py-3 text-base font-semibold hover:bg-line/60"
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className="ml-3 border-l border-line pl-3">
                      {item.children.map((child) => (
                        <li key={`m-${child.href}-${child.label}`}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="block min-h-11 rounded-lg px-3 py-3 text-sm hover:bg-line/60"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold">Theme</span>
              <ThemeToggle />
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link
                href="/contact-dygi"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-line px-4 py-3 text-center text-sm font-semibold"
              >
                Contact
              </Link>
              <Link
                href="/donate"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-accent px-4 py-3 text-center text-sm font-semibold text-navy"
              >
                Donate
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

