import Link from 'next/link';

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
  ],
];

export function SiteFooter() {
  return (
    <footer className="bg-deep pb-24 pt-14 lg:pb-10">
      <div className="mx-auto flex max-w-[1296px] flex-wrap items-start justify-between gap-10 px-5 lg:px-[clamp(20px,5vw,72px)] mb-10">
        <Link href="/" aria-label="DYGI home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-mark-inverted.svg" alt="DYGI" className="logo-on-dark w-24" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-mark.svg" alt="DYGI" className="logo-on-light w-24" />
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

      <div className="mx-auto max-w-[1296px] px-5 lg:px-[clamp(20px,5vw,72px)]">
        <p className="text-[13px] text-muted">
          © {new Date().getFullYear()} Disinvested Youth Gaming Initiative
        </p>
      </div>
    </footer>
  );
}

