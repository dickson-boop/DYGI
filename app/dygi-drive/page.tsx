import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { DriveQuoteForm } from '@/components/DriveQuoteForm';

export const metadata: Metadata = {
  title: 'DYGI Drive',
  description:
    'Book the DYGI Drive — a mobile gaming and tech lab for schools, community events, and celebrations across the Twin Cities.',
  alternates: { canonical: '/dygi-drive' },
};

const steps = [
  { title: 'Pick a date', body: 'Tell us the location and the window that works.' },
  { title: 'Choose a package', body: 'We confirm what is included and the deposit.' },
  { title: 'We roll up', body: 'Staff arrive with equipment, setup, and coaches.' },
];

const faqs = [
  {
    q: 'What ages is it for?',
    a: 'Primary is ages 10–18, but we adapt sessions for younger groups on request.',
  },
  {
    q: 'Do you travel outside the Twin Cities?',
    a: 'Yes, with travel factored into the quote. Ask us about your venue.',
  },
  {
    q: 'Is a deposit required?',
    a: 'Yes — the deposit secures the date and is deducted from the total. The balance is due at the event.',
  },
  {
    q: 'Can it run indoors?',
    a: 'It needs vehicle access plus roughly 20 feet of clearance. We will confirm the setup when you enquire.',
  },
];

export default function DrivePage() {
  return (
    <>
      <PageHeader
        eyebrow="DYGI Drive"
        title="The gaming lab that comes to you"
        intro="A branded mobile gaming and tech lab for schools, community days, and celebrations across the Twin Cities."
      >
        <Link
          href="#availability"
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
        >
          Check availability
        </Link>
        <Link
          href="#organisations"
          className="cut border border-[#2C5A73] px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          For schools & organisations
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 pt-12 lg:px-[clamp(20px,5vw,72px)]">
        <div className="grid gap-4 sm:grid-cols-2">
          <Image
            src="/photos/drive-racing.jpg"
            alt="A young person racing at a DYGI Drive event with a mentor beside them"
            width={2200}
            height={1467}
            sizes="(max-width: 640px) 100vw, 50vw"
            className="cut aspect-video w-full object-cover"
          />
          <Image
            src="/photos/drive-arcade.jpg"
            alt="Inside the DYGI Drive: an arcade cabinet and gaming stations"
            width={2200}
            height={1467}
            sizes="(max-width: 640px) 100vw, 50vw"
            className="cut aspect-video w-full object-cover"
          />
        </div>
      </section>

      <section aria-labelledby="availability" className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <h2 id="availability" className="font-label text-2xl font-semibold uppercase">
          Packages & availability
        </h2>
        <div className="mt-6 cut border border-line p-8">
          <p className="font-semibold">Dates are being opened for this season</p>
          <p className="mt-2 max-w-2xl text-muted">
            Self-serve booking goes live with the launch. Send an inquiry now and we will hold a
            conversation about your date, package pricing, and deposit.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="#quote"
              className="cut bg-accent px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
            >
              Request a quote
            </Link>
            <Link
              href="/events"
              className="cut border border-[#2C5A73] px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-ink transition-colors hover:border-accent"
            >
              See where we will be
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title} className="cut border border-line p-6">
              <h3 className="font-label text-lg font-semibold uppercase">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="organisations"
        aria-labelledby="organisations-heading"
        className="border-y border-line bg-line/20"
      >
        <div className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 id="organisations-heading" className="font-label text-2xl font-semibold uppercase">
                For schools & organisations
              </h2>
              <p className="mt-2 text-muted">
                Booking for a class, a club, or a community day? We quote by date, headcount, and
                venue, and we can build the session around a curriculum goal.
              </p>
              <ul className="mt-6 space-y-3 text-muted">
                <li>• Confirmed availability and staffing</li>
                <li>• Deposit and invoice for purchase orders</li>
                <li>• Travel and setup included in the quote</li>
                <li>• Optional curriculum tie-in</li>
              </ul>
              <p className="mt-6 text-sm text-muted">
                No self-serve checkout yet: every booking starts with a conversation so we can
                confirm the right setup.
              </p>
            </div>

            <div id="quote" className="cut border border-line bg-panel p-6 sm:p-8">
              <h3 className="font-label text-2xl font-semibold uppercase leading-none">Request a quote</h3>
              <p className="mt-2 text-sm text-muted">
                Tell us the date, venue and group. We will confirm availability and send a quote.
              </p>
              <div className="mt-6">
                <DriveQuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq" className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <h2 id="faq" className="font-label text-2xl font-semibold uppercase">
          Frequently asked questions
        </h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-4">
              <summary className="cursor-pointer list-none font-semibold marker:content-none">
                {faq.q}
                <span aria-hidden="true" className="float-right group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-2 text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand
        title="Bring the Drive to your community"
        body="Tell us your date and we will confirm availability and pricing."
        primaryHref="#quote"
        primaryLabel="Get a quote"
        secondaryHref="/get-involved"
        secondaryLabel="Sponsor the Drive"
      />
    </>
  );
}
