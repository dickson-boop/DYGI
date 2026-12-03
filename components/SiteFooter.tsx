import Link from 'next/link';
import { legalName, publicName } from '@/lib/site';

const groups = [
  {
    heading: 'Programs',
    links: [
      { href: '/programs', label: 'All programs' },
      { href: '/programs/academies', label: 'Academies' },
      { href: '/programs/bootcamps', label: 'Bootcamps' },
      { href: '/locations', label: 'Locations' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { href: '/donate', label: 'Donate' },
      { href: '/get-involved', label: 'Sponsor' },
      { href: '/volunteer', label: 'Volunteer' },
      { href: '/partner', label: 'Partner with us' },
    ],
  },
  {
    heading: 'About',
    links: [
      { href: '/about-dygi', label: 'Mission & Impact' },
      { href: '/dygi-team', label: 'Team' },
      { href: '/newsletter', label: 'News' },
      { href: '/events', label: 'Events' },
      { href: '/contact-dygi', label: 'Contact' },
    ],
  },
];

const legalLinks = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/accessibility', label: 'Accessibility' },
  { href: '/safeguarding', label: 'Safeguarding' },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3">
        {groups.map((group) => (
          <nav key={group.heading} aria-label={group.heading}>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-orange">
              {group.heading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {group.links.map((link) => (
                <li key={`${group.heading}-${link.href}-${link.label}`}>
                  <Link href={link.href} className="hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium">{publicName}</p>
            <p className="text-xs text-white/70">Legal name: {legalName}</p>
            <p className="mt-1 text-xs text-white/70">
              © {new Date().getFullYear()} DYGI. All rights reserved.
            </p>
            <p className="mt-1 text-xs text-white/70">
              DYGI is a 501(c)(3) nonprofit. Donations are tax-deductible.
            </p>
          </div>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/70">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
