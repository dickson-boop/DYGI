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

const tracks = [
  {
    name: 'Player sponsorship',
    detail:
      'Fund one player or a full pod — equipment, uniforms, coaching and certification support.',
  },
  {
    name: 'Program partnership',
    detail: 'Underwrite an academy, bootcamp or Hub cohort at a partner site.',
  },
  {
    name: 'Event sponsorship',
    detail: 'Support a tournament, State Fair activation or community event.',
  },
  {
    name: 'Community partnership',
    detail: 'Local businesses can support a specific activity or provide in-kind support.',
  },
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
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
        >
          Sponsor inquiry
        </Link>
        <Link
          href="/donate"
          className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          Donate instead
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <h2 className="font-label text-2xl font-semibold normal-case">Sponsor benefits</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="cut surface-card border border-line p-6">
              <h3 className="font-semibold">{benefit.title}</h3>
              <p className="mt-2 text-sm text-muted">{benefit.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="sponsor" className="border-y border-line bg-line/20">
        <div className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
          <h2 className="font-label text-2xl font-semibold normal-case">Sponsorship tracks</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Packages are tailored by player, program, event or community partnership. Request the
            current sponsor pack and we will match the level to your goals.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {tracks.map((track) => (
              <div key={track.name} className="cut surface-card border border-line p-6">
                <h3 className="font-label text-xl font-semibold normal-case leading-none">{track.name}</h3>
                <p className="mt-2 text-sm text-muted">{track.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              href="/contact-dygi/business"
              className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
            >
              Request the sponsor pack
            </Link>
            <Link
              href="/donate"
              className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-ink transition-colors hover:border-accent"
            >
              Donate instead
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <h2 className="font-label text-2xl font-semibold normal-case">Current sponsors</h2>
        {sponsors.length > 0 ? (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sponsors.map((sponsor) => (
              <li key={sponsor._id} className="cut surface-card border border-line p-5">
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
