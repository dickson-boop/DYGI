import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { ProgramList } from '@/components/ProgramList';
import { getPrograms } from '@/lib/sanity/content';

export const metadata: Metadata = {
  title: 'Academies',
  description:
    'DYGI Academies are multi-week programs in partner community spaces across Minneapolis and Saint Paul.',
  alternates: { canonical: '/programs/academies' },
};

export const revalidate = 300;

export default async function AcademiesPage() {
  const programs = await getPrograms('academy');

  return (
    <>
      <PageHeader
        eyebrow="Programs"
        title="Academies"
        intro="Multi-week programs in partner community spaces, built around the games youth already love."
      />

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <ProgramList
          programs={programs}
          emptyMessage="Academy dates for the next term are being confirmed. Register your interest and we will contact you first."
        />
      </section>

      <CtaBand
        title="Bring an Academy to your community"
        body="We run academies in partner venues — schools, clubs, and community centres."
        primaryHref="/partner"
        primaryLabel="Partner with us"
        secondaryHref="/programs/bootcamps"
        secondaryLabel="See bootcamps"
      />
    </>
  );
}
