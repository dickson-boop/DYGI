import Link from 'next/link';
import { socialLinks } from '@/lib/social';

/**
 * Footer per build-kit comp: deep-navy surface, mark logo, three-column link
 * grid (Programs / Team / Privacy · Drive / News / Terms · Locations / App /
 * Safeguarding), and the organisation line.
 */
const columns = [
  [
    { href: '/programs', label: 'Programs' },
    { href: '/dygi-team', label: 'Team' },
    { href: '/privacy', label: 'Privacy' },
  ],
  [
    { href: '/dygi-drive', label: 'DYGI Drive' },
    { href: '/newsletter', label: 'News' },
    { href: '/terms', label: 'Terms' },
  ],
  [
    { href: '/locations', label: 'Locations' },
    { href: '/app', label: 'DYGI App' },
    { href: '/safeguarding', label: 'Safeguarding' },
    { href: '/contact-dygi', label: 'Contact' },
  ],
];

export function SiteFooter() {
  return (
    <footer className="bg-deep pb-24 pt-16 lg:pb-10">
      <div className="mb-10 flex w-full flex-wrap items-center justify-between gap-12 px-5 lg:px-[clamp(20px,3vw,64px)]">
        <Link href="/" aria-label="DYGI home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-mark-solid-wordmark.svg"
            alt="DYGI"
            className="logo-on-dark block h-auto w-20 lg:w-24 2xl:w-28"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-mark-solid-wordmark-light.svg"
            alt="DYGI"
            className="logo-on-light block h-auto w-20 lg:w-24 2xl:w-28"
          />
        </Link>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-12 gap-y-3 text-[15px] sm:grid-cols-3"
        >
          {columns.map((column, index) => (
            <div key={index} className="space-y-3">
              {column.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-ink/80 transition-colors hover:text-accent-ink"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className="w-full border-t border-line/60 px-5 pt-6 lg:px-[clamp(20px,3vw,64px)]">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <p className="text-[13px] text-muted">
            © {new Date().getFullYear()} Disinvested Youth Gaming Initiative
          </p>
          <nav aria-label="Social" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="font-label text-[12px] uppercase tracking-[0.08em] text-ink/70 transition-colors hover:text-accent-ink"
                aria-label={`DYGI on ${social.label}`}
              >
                {social.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

