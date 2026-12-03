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
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
        >
          Register interest
        </Link>
        <Link
          href="/locations"
          className="rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
        >
          Find a location
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-2xl font-bold">All programs</h2>
        <div className="mt-6">
          <ProgramList
            programs={programs}
            emptyMessage="Our program catalogue is being updated. Register your interest and we will contact you with the next start date."
          />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          <Link
            href="/programs/academies"
            className="rounded-xl border border-line p-6 transition hover:shadow-card"
          >
            <h3 className="font-display text-lg font-bold">Academies</h3>
            <p className="mt-2 text-sm text-muted">
              Multi-week programs in partner community spaces, built around games youth already love.
            </p>
          </Link>
          <Link
            href="/programs/bootcamps"
            className="rounded-xl border border-line p-6 transition hover:shadow-card"
          >
            <h3 className="font-display text-lg font-bold">Bootcamps</h3>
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
