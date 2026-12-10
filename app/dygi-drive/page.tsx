import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DriveRoad } from '@/components/DriveRoad';
import { DriveQuoteForm } from '@/components/DriveQuoteForm';

export const metadata: Metadata = {
  title: 'DYGI Drive',
  description:
    'A gaming truck with eight PCs and two DYGI staff. Book a two-hour party, or bring it to your school across the Twin Cities.',
  alternates: { canonical: '/dygi-drive' },
};

const DRIVE_BOOK_URL = 'https://drive.dygi.org/';

const container =
  'mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)]';

const stats = [
  { value: '8', label: 'gaming PCs, keyboards and mice' },
  { value: '2', label: 'DYGI staff at every party' },
  { value: 'Starlink', label: 'internet on board' },
  { value: 'Heated', label: 'and cooled, all year' },
];

const steps = [
  {
    title: 'We pull up',
    body: 'The music is on, we park, and our staff hop out with high fives.',
  },
  {
    title: 'Set up',
    body: 'We ask who plays what and check every PC before the kids sit down.',
  },
  {
    title: 'Rules',
    body: 'We go over the truck rules before anyone plays. Quick and clear.',
  },
  {
    title: 'Open play',
    body: 'Kids pick from our game menu: Fortnite, Valorant, racing and more.',
  },
  {
    title: 'Tournaments',
    body: 'A full tournament is a bigger event: about four hours and around 50 kids.',
  },
];

const schoolPrograms = [
  'Coding and game design',
  'PC building and repair',
  'AI and emerging tech',
  'Microsoft Office and digital skills',
  'Esports and broadcast',
  'Career and readiness workshops',
];

const faqs = [
  {
    q: 'What ages is it for?',
    a: 'Primary is ages 10–18, but we adapt sessions for younger groups on request.',
  },
  {
    q: 'Do you travel outside the Twin Cities?',
    a: 'Yes. The trip charge is calculated by distance when you book.',
  },
  {
    q: 'Is a deposit required?',
    a: 'Yes — paying in full locks the date. The booking site shows the total before you pay.',
  },
  {
    q: 'Can it run indoors?',
    a: 'It needs vehicle access plus roughly 20 feet of clearance. We confirm setup when you book.',
  },
];

export default function DrivePage() {
  return (
    <div className="bg-[#12100F] text-[#F4F1EA]">
      {/* HERO — full-bleed photograph, sentence-case type, offer cards */}
      <section className="relative min-h-[680px] overflow-hidden lg:min-h-[760px]">
        <Image
          src="/photos/drive-racing.jpg"
          alt="Young people racing at a DYGI Drive event with a mentor beside them"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,16,15,0.97)_0%,rgba(18,16,15,0.82)_48%,rgba(18,16,15,0.35)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,16,15,0.1)_0%,rgba(18,16,15,0.2)_60%,rgba(18,16,15,0.95)_100%)] lg:hidden"
        />

        <div className={`relative ${container} flex min-h-[680px] flex-col justify-center py-16 lg:min-h-[760px] lg:py-24`}>
          <p className="font-sans text-sm font-semibold normal-case tracking-[0.18em] text-[#FB8500]">
            DYGI Drive
          </p>
          <h1 className="mt-5 max-w-[820px] font-sans text-[clamp(42px,6vw,84px)] font-bold leading-[0.95] tracking-[-0.04em]">
            A gaming truck that comes to <span className="text-[#FB8500]">your party</span> or{' '}
            <span className="text-[#FB8500]">your school.</span>
          </h1>
          <p className="mt-6 max-w-[620px] text-lg leading-relaxed text-[#D8D0C5]">
            The truck has eight gaming PCs. Two DYGI staff run each two-hour party, and a DYGI
            instructor teaches each class.
          </p>

          <div className="mt-10 grid max-w-[760px] gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-[#12100F]/80 p-6 backdrop-blur">
              <h2 className="font-sans text-xl font-bold">Parties</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#C9C2B8]">
                Two hours, eight PCs, two DYGI staff. From $799, plus trip charge.
              </p>
              <a
                href={DRIVE_BOOK_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#FB8500] px-5 py-2.5 font-sans text-sm font-bold text-[#12100F] transition-colors hover:bg-[#FFA23A]"
              >
                Book a party →
              </a>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#12100F]/80 p-6 backdrop-blur">
              <h2 className="font-sans text-xl font-bold">Schools and programs</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#C9C2B8]">
                Pick from coding, PC building, AI and Microsoft Office, then plan with us.
              </p>
              <a
                href="#schools"
                className="mt-4 inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 py-2.5 font-sans text-sm font-bold transition-colors hover:border-[#FB8500]"
              >
                See the classes →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section aria-label="What is on the truck" className="relative overflow-hidden border-b border-[#2C2622]">
        <div className={`${container} grid gap-8 pb-4 pt-10 sm:grid-cols-2 lg:grid-cols-4`}>
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-sans text-3xl font-bold tracking-[-0.03em]">{stat.value}</p>
              <p className="mt-1 text-sm text-[#B8B2A7]">{stat.label}</p>
            </div>
          ))}
        </div>
        <DriveRoad />
      </section>

      {/* BOOK A PARTY */}
      <section aria-labelledby="book" className="border-b border-[#2C2622]">
        <div className={`${container} grid gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28`}>
          <div>
            <p className="font-sans text-sm font-semibold normal-case tracking-[0.18em] text-[#FB8500]">
              Parties
            </p>
            <h2 id="book" className="mt-4 font-sans text-[clamp(38px,4vw,60px)] font-bold leading-[0.98] tracking-[-0.04em]">
              Book a party.
            </h2>
            <p className="mt-5 max-w-[560px] text-lg leading-relaxed text-[#C9C2B8]">
              Tell us where and when. You see the trip charge, open dates and the total before
              you pay. Pay in full to lock the date.
            </p>
            <dl className="mt-8 grid max-w-[560px] gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#2C2622] bg-[#1A1715] p-5">
                <dt className="font-sans text-sm font-semibold text-[#F4F1EA]">Two hours</dt>
                <dd className="mt-1 text-sm text-[#B8B2A7]">Eight PCs, two staff, setup and play.</dd>
              </div>
              <div className="rounded-2xl border border-[#2C2622] bg-[#1A1715] p-5">
                <dt className="font-sans text-sm font-semibold text-[#F4F1EA]">Ages 10–18</dt>
                <dd className="mt-1 text-sm text-[#B8B2A7]">Adaptable for younger groups on request.</dd>
              </div>
            </dl>
            <a
              href={DRIVE_BOOK_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#FB8500] px-6 py-3 font-sans text-base font-bold text-[#12100F] transition-colors hover:bg-[#FFA23A]"
            >
              Book on drive.dygi.org →
            </a>
            <p className="mt-4 text-sm text-[#B8B2A7]">
              Nonprofits can request 20% off the party price.
            </p>
          </div>

          <div className="rounded-3xl border border-[#2C2622] bg-[#1A1715] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-sans text-sm font-semibold text-[#B8B2A7]">Your party</p>
                <h3 className="mt-1 font-sans text-2xl font-bold">Two hours, eight PCs</h3>
              </div>
              <span className="rounded-full bg-[#FB8500] px-3 py-1.5 font-sans text-sm font-bold text-[#12100F]">
                From $799
              </span>
            </div>
            <dl className="mt-7 space-y-4 border-t border-[#2C2622] pt-6 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#B8B2A7]">Two hours, eight PCs, two staff</dt>
                <dd className="font-semibold">$799</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#B8B2A7]">Trip charge</dt>
                <dd className="font-semibold">Calculated by distance</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[#2C2622] pt-4">
                <dt className="font-semibold">Total</dt>
                <dd className="font-sans text-3xl font-bold">$799 + trip</dd>
              </div>
            </dl>
            <a
              href={DRIVE_BOOK_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex min-h-12 w-full items-center justify-center rounded-full bg-[#FB8500] px-6 py-3 font-sans text-center text-base font-bold text-[#12100F] transition-colors hover:bg-[#FFA23A]"
            >
              Check dates and book
            </a>
            <p className="mt-4 text-center text-xs leading-relaxed text-[#8F877D]">
              You will finish on drive.dygi.org. Payment is handled there.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT HAPPENS */}
      <section aria-labelledby="what-happens" className="border-b border-[#2C2622]">
        <div className={`${container} py-20 lg:py-28`}>
          <p className="font-sans text-sm font-semibold normal-case tracking-[0.18em] text-[#FB8500]">
            The party
          </p>
          <h2 id="what-happens" className="mt-4 max-w-[760px] font-sans text-[clamp(38px,4vw,60px)] font-bold leading-[0.98] tracking-[-0.04em]">
            What happens at the party.
          </h2>
          <p className="mt-4 max-w-[560px] text-lg text-[#C9C2B8]">
            Two DYGI staff run the whole party, start to finish.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-2xl border border-[#2C2622] bg-[#1A1715] p-5">
                <span className="font-sans text-sm font-bold text-[#FB8500]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-sans text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B2A7]">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Image
              src="/photos/drive-racing.jpg"
              alt="A young person racing at a DYGI Drive event"
              width={2200}
              height={1467}
              sizes="(max-width: 640px) 100vw, 33vw"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <Image
              src="/photos/drive-arcade.jpg"
              alt="Inside the DYGI Drive arcade"
              width={2200}
              height={1467}
              sizes="(max-width: 640px) 100vw, 33vw"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <Image
              src="/photos/community-kids.jpg"
              alt="Young people at a DYGI community event"
              width={1400}
              height={2099}
              sizes="(max-width: 640px) 100vw, 33vw"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* SCHOOLS */}
      <section id="schools" aria-labelledby="schools-heading" className="border-b border-[#2C2622]">
        <div className={`${container} grid gap-12 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:py-28`}>
          <div>
            <p className="font-sans text-sm font-semibold normal-case tracking-[0.18em] text-[#FB8500]">
              Schools and programs
            </p>
            <h2 id="schools-heading" className="mt-4 font-sans text-[clamp(38px,4vw,60px)] font-bold leading-[0.98] tracking-[-0.04em]">
              Bring the truck to your school.
            </h2>
            <p className="mt-5 max-w-[540px] text-lg leading-relaxed text-[#C9C2B8]">
              Pick from classes in coding, PC building, AI, Microsoft Office and more. We plan the
              day with you, then bring the equipment, staff and curriculum.
            </p>
            <ul className="mt-7 grid gap-2 text-[#D8D0C5] sm:grid-cols-2">
              {schoolPrograms.map((program) => (
                <li key={program} className="flex gap-2 text-sm leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FB8500]" aria-hidden="true" />
                  {program}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={DRIVE_BOOK_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center rounded-full bg-[#FB8500] px-6 py-3 font-sans text-base font-bold text-[#12100F] transition-colors hover:bg-[#FFA23A]"
              >
                Plan a school visit →
              </a>
              <Link
                href="/contact-dygi/business"
                className="inline-flex min-h-12 items-center rounded-full border border-[#3A322B] px-6 py-3 font-sans text-base font-bold transition-colors hover:border-[#FB8500]"
              >
                Talk to us
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-[#2C2622] bg-[#1A1715] p-6 sm:p-8">
            <p className="font-sans text-sm font-semibold normal-case tracking-[0.18em] text-[#FB8500]">
              For teachers
            </p>
            <h3 className="mt-3 font-sans text-3xl font-bold tracking-[-0.03em]">
              A class that feels like a field trip.
            </h3>
            <p className="mt-4 text-[#C9C2B8]">
              We can build the session around a curriculum goal, a club, or a reward day. Every
              class is led by a DYGI instructor.
            </p>
            <dl className="mt-6 space-y-3 border-t border-[#2C2622] pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#B8B2A7]">Group size</dt>
                <dd className="font-semibold">Planned with you</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#B8B2A7]">Location</dt>
                <dd className="font-semibold">Your school or site</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#B8B2A7]">Setup</dt>
                <dd className="font-semibold">We bring everything</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* QUOTE FALLBACK */}
      <section id="quote" aria-labelledby="quote-heading" className="border-b border-[#2C2622]">
        <div className={`${container} grid gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:py-28`}>
          <div>
            <p className="font-sans text-sm font-semibold normal-case tracking-[0.18em] text-[#FB8500]">
              Prefer to talk first?
            </p>
            <h2 id="quote-heading" className="mt-4 font-sans text-[clamp(36px,4vw,56px)] font-bold leading-[0.98] tracking-[-0.04em]">
              Tell us what you are planning.
            </h2>
            <p className="mt-5 max-w-[500px] text-lg leading-relaxed text-[#C9C2B8]">
              If you need a purchase order, a custom school day, or a date that is not on the
              booking site yet, send us the details and we will come back to you.
            </p>
            <a
              href={DRIVE_BOOK_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex min-h-12 items-center rounded-full bg-[#FB8500] px-6 py-3 font-sans text-base font-bold text-[#12100F] transition-colors hover:bg-[#FFA23A]"
            >
              Book a date on drive.dygi.org →
            </a>
          </div>
          <div className="rounded-3xl border border-[#2C2622] bg-[#1A1715] p-6 sm:p-8">
            <h3 className="font-sans text-2xl font-bold">Request a quote</h3>
            <p className="mt-2 text-sm text-[#B8B2A7]">
              Tell us the date, venue and group. We will confirm availability and pricing.
            </p>
            <div className="mt-6">
              <DriveQuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="border-b border-[#2C2622]">
        <div className={`${container} grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-28`}>
          <div>
            <p className="font-sans text-sm font-semibold normal-case tracking-[0.18em] text-[#FB8500]">
              Before you book
            </p>
            <h2 id="faq" className="mt-4 font-sans text-[clamp(36px,4vw,56px)] font-bold leading-[0.98] tracking-[-0.04em]">
              Good questions.
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-2xl border border-[#2C2622] bg-[#1A1715] p-5">
                <summary className="cursor-pointer list-none font-sans font-semibold marker:content-none">
                  {faq.q}
                  <span aria-hidden="true" className="float-right text-[#FB8500] group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#B8B2A7]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className={`${container} py-20 lg:py-28`}>
        <div className="rounded-3xl bg-[#FB8500] p-8 text-[#12100F] sm:p-12">
          <p className="font-sans text-sm font-semibold normal-case tracking-[0.18em]">DYGI Drive</p>
          <h2 className="mt-3 max-w-[760px] font-sans text-[clamp(36px,4vw,60px)] font-bold leading-[0.98] tracking-[-0.04em]">
            Bring the truck to your people.
          </h2>
          <p className="mt-4 max-w-[560px] text-lg leading-relaxed text-[#12100F]/75">
            Pick a date on the booking site, or send us the details and we will help you plan it.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={DRIVE_BOOK_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center rounded-full bg-[#12100F] px-6 py-3 font-sans text-base font-bold text-[#F4F1EA] transition-colors hover:bg-[#1A1715]"
            >
              Book a date →
            </a>
            <Link
              href="/contact-dygi/business"
              className="inline-flex min-h-12 items-center rounded-full border-2 border-[#12100F] px-6 py-3 font-sans text-base font-bold transition-colors hover:bg-[#12100F] hover:text-[#F4F1EA]"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
