import Link from 'next/link';

/**
 * Primary navigation. Mirrors spec/design.md §1 (live slugs kept, default #10).
 * Sub-items (Programs, About, Updates) are flattened here for v1; the design doc
 * describes grouped dropdowns once the child routes exist.
 */
const nav = [
  { href: '/programs', label: 'Programs' },
  { href: '/dygi-drive', label: 'DYGI Drive' },
  { href: '/store', label: 'Store' },
  { href: '/app', label: 'App' },
  { href: '/about-dygi', label: 'About' },
  { href: '/newsletter', label: 'Updates' },
  { href: '/contact-dygi', label: 'Contact' },
];

export function SiteHeader() {
  return (
    <header className="border-b border-black/10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight">
          DYGI
        </Link>
        <nav aria-label="Main" className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/donate"
          className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white"
        >
          Donate
        </Link>
      </div>
    </header>
  );
}
