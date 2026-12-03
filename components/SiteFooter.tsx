import Link from 'next/link';
import { legalName, publicName } from '@/lib/site';

const legalLinks = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/accessibility', label: 'Accessibility' },
  { href: '/safeguarding', label: 'Safeguarding' },
  { href: '/contact-dygi', label: 'Contact' },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-black/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm">
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
          {legalLinks.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="text-muted">
          <p className="font-medium text-ink">{publicName}</p>
          <p className="text-xs">Legal name: {legalName}</p>
          <p className="text-xs mt-1">© {new Date().getFullYear()} DYGI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
