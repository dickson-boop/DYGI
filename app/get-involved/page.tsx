import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { getSponsors } from '@/lib/sanity/content';

export const metadata: Metadata = {
  title: 'Sponsors & Partners',
  description:
    'Sponsor DYGI and reach emerging tech talent while making a tax-deductible investment in youth.',
  alternates: { canonical: '/get-involved' },
};

export const revalidate = 300;

const tiers = [
  { name: 'Power-Up — $2,500', detail: 'Logo on the website and event materials.' },
  { name: 'Skill Builder — $5,000', detail: 'Logo placement, event recognition, and social features.' },
  { name: 'Innovation — $7,500', detail: 'Front-of-site recognition and program co-branding.' },
  { name: 'Title — $10,000', detail: 'Naming opportunities and the annual recognition ceremony.' },
];

const benefits = [
  {
    title: 'Your brand, front and centre',
    body: 'Website, social, and event materials — always represented with care.',
  },
  {
    title: '501(c)(3) tax deductible',
    body: 'We supply the documentation your finance team needs.',
  },
  {
    title: 'Access to top talent',
    body: 'Meet emerging talent through job placement services and events.',
  },
  {
    title: 'Annual recognition',
    body: 'Celebrated at our yearly recognition ceremony, with press coverage.',
  },
];

export default async function SponsorsPage() {
  const sponsors = await getSponsors();

  return (
    <>
      <PageHeader
        eyebrow="Get involved"
        title="Sponsor the next generation of tech talent"
        intro="DYGI offers several ways for you or your organisation to get involved — from a one-day clinic to a multi-week bootcamp."
      >
        <Link
          href="/contact-dygi/business"
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
        >
          Sponsor inquiry
        </Link>
        <Link
          href="/donate"
          className="cut border border-[#2C5A73] px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          Donate instead
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-2xl uppercase">Sponsor benefits</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="cut border border-line p-6">
              <h3 className="font-semibold">{benefit.title}</h3>
              <p className="mt-2 text-sm text-muted">{benefit.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-line/20">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-display text-2xl uppercase">Sponsorship tiers</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Each tier builds on the one before it, giving you increasing visibility, engagement, and
            community impact.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <caption className="sr-only">Sponsorship tiers and benefits</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Tier
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    What it includes
                  </th>
                </tr>
              </thead>
              <tbody>
                {tiers.map((tier) => (
                  <tr key={tier.name} className="border-b border-line">
                    <th scope="row" className="py-3 pr-4 font-semibold text-link">
                      {tier.name}
                    </th>
                    <td className="py-3 text-muted">{tier.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-2xl uppercase">Current sponsors</h2>
        {sponsors.length > 0 ? (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sponsors.map((sponsor) => (
              <li key={sponsor._id} className="cut border border-line p-5">
                <p className="font-semibold">{sponsor.name}</p>
                {sponsor.tier ? <p className="text-sm text-muted">{sponsor.tier}</p> : null}
                {sponsor.url ? (
                  <a
                    href={sponsor.url}
                    className="mt-2 inline-block text-sm font-semibold text-link underline"
                  >
                    Website
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-muted">
            Sponsor recognition is being updated. Interested in being listed here?{' '}
            <Link href="/contact-dygi/business" className="font-semibold text-link underline">
              Start a conversation
            </Link>
            .
          </p>
        )}

        <p className="mt-10 text-sm text-muted">
          Thanks to our partnership with the Minneapolis Foundation, donations are tax-deductible.
        </p>
      </section>

      <CtaBand
        title="Ready to make an impact?"
        body="Tell us your goals and we will build a sponsorship package around them."
        primaryHref="/contact-dygi/business"
        primaryLabel="Talk to us"
        secondaryHref="/partner"
        secondaryLabel="Host the Drive"
      />
    </>
  );
}
