import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';

export const metadata: Metadata = {
  title: 'Partner with us',
  description:
    'Host DYGI programs, book the Drive, or build a sponsorship package for your organisation.',
  alternates: { canonical: '/partner' },
};

const paths = [
  {
    title: 'Host a program',
    body: 'Bring an academy or bootcamp to your school, club, or community centre. We handle curriculum and coaching; you provide the room and the young people.',
    cta: 'Start a partnership',
  },
  {
    title: 'Book DYGI Drive',
    body: 'A mobile gaming and tech lab for events, festivals, and community days across the Twin Cities.',
    cta: 'See availability',
  },
  {
    title: 'Sponsor a cohort',
    body: 'Fund a group through a full program and be recognised on the site, at events, and in the annual review.',
    cta: 'See sponsor tiers',
  },
  {
    title: 'Hire our graduates',
    body: 'Meet emerging talent through job placement services and apprenticeship pipelines.',
    cta: 'Talk to us',
  },
];

export default function PartnerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partner with us"
        title="Build a pipeline, not a photo op"
        intro="DYGI partnerships are practical: rooms filled, skills built, and young people connected to real roles."
      >
        <Link
          href="/contact-dygi/business"
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
        >
          Start a conversation
        </Link>
        <Link
          href="/dygi-drive"
          className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          Book the Drive
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <h2 className="font-label text-2xl font-semibold normal-case">Ways to partner</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {paths.map((path) => (
            <li key={path.title} className="cut border border-line p-6">
              <h3 className="font-label text-lg font-semibold normal-case">{path.title}</h3>
              <p className="mt-2 text-sm text-muted">{path.body}</p>
              <p className="mt-4 text-sm font-semibold text-link">{path.cta} →</p>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-sm text-muted">
          All partnerships run through the Minneapolis Foundation, so contributions are
          tax-deductible and documented.
        </p>
      </section>

      <CtaBand
        title="Tell us what you need"
        body="Headcount, dates, and outcomes — we will shape a program around it."
        primaryHref="/contact-dygi/business"
        primaryLabel="Contact us"
        secondaryHref="/get-involved"
        secondaryLabel="Sponsor DYGI"
      />
    </>
  );
}
