import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { VolunteerForm } from '@/components/VolunteerForm';
import { CtaBand } from '@/components/CtaBand';

export const metadata: Metadata = {
  title: 'Minnesota State Fair',
  description:
    'DYGI at the Minnesota State Fair with YWCA St. Paul — a look back at 2026 and the volunteer interest list for next year.',
  alternates: { canonical: '/events/state-fair' },
};

export default function StateFairPage() {
  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Twelve days at the State Fair"
        intro="For the 2026 Minnesota State Fair, DYGI joined YWCA St. Paul to bring gaming, learning and conversation to families from across the state."
      >
        <Link
          href="#volunteer"
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
        >
          Join the volunteer list
        </Link>
        <Link
          href="/get-involved#sponsor"
          className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          Sponsor the activation
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
          <div className="cut overflow-hidden border border-line">
            <Image
              src="/photos/community-kids.jpg"
              alt="Young people at a DYGI community event"
              width={1400}
              height={2099}
              sizes="(max-width: 768px) 100vw, 55vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div>
            <p className="font-label text-xs normal-case tracking-[0.12em] text-accent-ink">
              2026 recap
            </p>
            <h2 className="mt-2 font-label text-2xl font-semibold normal-case leading-none lg:text-3xl">
              Gaming, learning and a lot of first conversations
            </h2>
            <p className="mt-4 text-muted">
              The DYGI and YWCA St. Paul activation ran from August 27 to September 7, 2026 at the
              Minnesota State Fairgrounds in Falcon Heights.
            </p>
            <ul className="mt-5 space-y-2 text-muted">
              <li>• Hands-on gaming and tech demos for families</li>
              <li>• Conversations about programs, the DYGI Drive and the app</li>
              <li>• 180 volunteer shifts scheduled across the run</li>
              <li>• A visible home for the YWCA St. Paul partnership</li>
            </ul>
            <p className="mt-5 text-sm text-muted">
              The 2026 event has closed. The interest list below is for the next State Fair
              activation.
            </p>
          </div>
        </div>
      </section>

      <section id="volunteer" className="border-y border-line bg-line/20">
        <div className="mx-auto grid max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] gap-10 px-5 py-16 lg:px-[clamp(20px,5vw,72px)] md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-label text-xs normal-case tracking-[0.12em] text-accent-ink">
              Volunteers
            </p>
            <h2 className="mt-2 font-label text-2xl font-semibold normal-case leading-none lg:text-3xl">
              Next year starts here
            </h2>
            <p className="mt-4 text-muted">
              Shifts run across the full fair: mornings, afternoons and evenings. Tell us when you
              are available and what you would like to do. We will contact you when the next
              schedule opens.
            </p>
            <p className="mt-4 text-sm text-muted">
              Typical roles: greeting families, helping at gaming stations, sharing program
              information, and capturing signups. Training is provided.
            </p>
          </div>
          <div className="cut border border-line bg-panel p-6 sm:p-8">
            <VolunteerForm />
          </div>
        </div>
      </section>

      <CtaBand
        title="Bring DYGI to your event"
        body="The Drive travels. Tell us about your school, festival or community day."
        primaryHref="/dygi-drive"
        primaryLabel="Book the Drive"
        secondaryHref="/partner"
        secondaryLabel="Partner with us"
      />
    </>
  );
}
