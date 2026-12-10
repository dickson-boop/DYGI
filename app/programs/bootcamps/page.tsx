import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { ProgramList } from '@/components/ProgramList';
import { getPrograms } from '@/lib/sanity/content';

export const metadata: Metadata = {
  title: 'Bootcamps',
  description:
    'DYGI Bootcamps are focused intensives that take a technical skill from zero to demonstrable.',
  alternates: { canonical: '/programs/bootcamps' },
};

export const revalidate = 300;

export default async function BootcampsPage() {
  const programs = await getPrograms('bootcamp');

  return (
    <>
      <PageHeader
        eyebrow="Programs"
        title="Bootcamps"
        intro="Focused intensives that take a skill from zero to demonstrable in a short window."
      />

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <ProgramList
          programs={programs}
          emptyMessage="Bootcamp dates for the next cohort are being confirmed. Register your interest and we will contact you first."
        />
      </section>

      <CtaBand
        title="Host a bootcamp"
        body="Intensives work best with a room, reliable connectivity, and a group ready to build."
        primaryHref="/partner"
        primaryLabel="Partner with us"
        secondaryHref="/programs/academies"
        secondaryLabel="See academies"
      />
    </>
  );
}
