import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { ProgramList } from '@/components/ProgramList';
import { getPrograms } from '@/lib/sanity/content';

export const metadata: Metadata = {
  title: 'Programs',
  description:
    'DYGI programs: academies, bootcamps, and tech hubs that turn gaming into career-ready digital skills.',
  alternates: { canonical: '/programs' },
};

export const revalidate = 300;

export default async function ProgramsPage() {
  const programs = await getPrograms();

  return (
    <>
      <PageHeader
        eyebrow="Programs"
        title="From first session to first role"
        intro="Gamified learning, real mentorship, and career pathways — delivered where youth already are."
      >
        <Link
          href="/contact-dygi/enroll"
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
        >
          Register interest
        </Link>
        <Link
          href="/locations"
          className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          Find a location
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <h2 className="font-label text-2xl font-semibold normal-case">All programs</h2>
        <div className="mt-6">
          <ProgramList
            programs={programs}
            emptyMessage="Our program catalogue is being updated. Register your interest and we will contact you with the next start date."
          />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          <Link
            href="/programs/academies"
            className="cut surface-card border border-line p-6 transition hover:border-accent/60 hover:shadow-card"
          >
            <h3 className="font-label text-lg font-semibold normal-case">Academies</h3>
            <p className="mt-2 text-sm text-muted">
              Multi-week programs in partner community spaces, built around games youth already love.
            </p>
          </Link>
          <Link
            href="/programs/bootcamps"
            className="cut surface-card border border-line p-6 transition hover:border-accent/60 hover:shadow-card"
          >
            <h3 className="font-label text-lg font-semibold normal-case">Bootcamps</h3>
            <p className="mt-2 text-sm text-muted">
              Focused intensives that take a skill from zero to demonstrable in a short window.
            </p>
          </Link>
        </div>
      </section>

      <CtaBand
        title="Not sure where to start?"
        body="Tell us the age and interests and we will point you to the right program."
        primaryHref="/contact-dygi/enroll"
        primaryLabel="Talk to us"
        secondaryHref="/events"
        secondaryLabel="See events"
      />
    </>
  );
}
