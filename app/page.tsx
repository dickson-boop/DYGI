import type { Metadata } from 'next';
import Link from 'next/link';
import { getHomeData, type UpcomingEvent } from '@/lib/sanity/queries';

export const metadata: Metadata = {
  title: 'DYGI — Helping youth reach greater potential',
  description:
    'DYGI equips youth with real-world skills through mentorship, technology, and gamified learning. Explore programs, book DYGI Drive, or support our work.',
  alternates: { canonical: '/' },
};

export const revalidate = 300;

const audiences = [
  {
    title: 'For families',
    body: 'DYGI offers a path to success beyond traditional education. We equip youth with real-world skills through mentorship, technology, and gamified learning experiences.',
    href: '/programs',
    cta: 'Explore programs',
  },
  {
    title: 'For students',
    body: 'DYGI is a place to grow, learn, and connect. We provide the tools, mentorship, and community youth need to thrive in education, and create lasting impact beyond the classroom.',
    href: '/programs',
    cta: 'Find a program',
  },
  {
    title: 'For donors',
    body: 'DYGI is an investment in the next generation of tech leaders. We are building a pipeline of talent that starts with passion and ends with real-world impact.',
    href: '/donate',
    cta: 'Support DYGI',
  },
];

function formatEventWhen(event: UpcomingEvent): string {
  const start = new Date(event.start);
  const date = start.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'America/Chicago',
  });
  const time = start.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Chicago',
  });
  const end = event.end ? new Date(event.end) : null;
  const endTime = end
    ? end.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: 'America/Chicago',
      })
    : null;

  return endTime ? `${date} · ${time} – ${endTime} CST` : `${date} · ${time} CST`;
}

export default async function HomePage() {
  const { showMetrics, metrics, events } = await getHomeData();

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          Helping youth reach greater potential
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          DYGI empowers youth through gamified, hands-on technology programs — mentorship,
          real skills, and a community that lasts well beyond the classroom.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/programs"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
          >
            Explore programs
          </Link>
          <Link
            href="/dygi-drive"
            className="rounded-full border border-black/20 px-5 py-2.5 text-sm font-semibold"
          >
            Book DYGI Drive
          </Link>
        </div>
      </section>

      <section aria-labelledby="work-that-matters" className="mx-auto max-w-6xl px-4 pb-16">
        <h2
          id="work-that-matters"
          className="text-sm font-semibold uppercase tracking-wide text-muted"
        >
          Work that matters
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {audiences.map((item) => (
            <article key={item.title} className="rounded-lg border border-black/10 p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.body}</p>
              <Link
                href={item.href}
                className="mt-4 inline-block text-sm font-semibold hover:underline"
              >
                {item.cta} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/*
        FR-16 / D-07: the metrics section is omitted entirely unless the CMS toggle is
        on AND at least one metric is verified. It must never render "0+" again.
      */}
      {showMetrics ? (
        <section aria-labelledby="impact" className="border-y border-black/10 bg-black/[0.02]">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2
              id="impact"
              className="text-sm font-semibold uppercase tracking-wide text-muted"
            >
              Our impact
            </h2>
            <dl className="mt-6 grid gap-8 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric._id}>
                  <dd className="text-4xl font-bold">{metric.value}</dd>
                  <dt className="mt-1 text-sm text-muted">
                    {metric.label}
                    {metric.period ? <span className="text-muted"> {metric.period}</span> : null}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      {/* FR-08: events are filtered to future dates in the query, so past events
          can never appear under "Upcoming". The section hides when empty. */}
      {events.length > 0 ? (
        <section aria-labelledby="upcoming-events" className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="upcoming-events" className="text-2xl font-bold">
              Upcoming events
            </h2>
            <Link href="/events" className="text-sm font-semibold hover:underline">
              All events →
            </Link>
          </div>
          <ul className="mt-6 divide-y divide-black/10 border-y border-black/10">
            {events.map((event) => (
              <li
                key={event._id}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <h3 className="font-semibold">{event.title}</h3>
                  {event.locationName ? (
                    <p className="text-sm text-muted">{event.locationName}</p>
                  ) : null}
                </div>
                <p className="text-sm text-muted">{formatEventWhen(event)}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-xl border border-black/10 p-8">
          <h2 className="text-2xl font-bold">Bring DYGI Drive to your community</h2>
          <p className="mt-2 max-w-2xl text-muted">
            A mobile gaming and tech lab that comes to schools, community centres, and events
            across the Twin Cities. Book a date, or ask us to quote your organisation.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/dygi-drive"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
            >
              Check availability
            </Link>
            <Link
              href="/dygi-drive#organisations"
              className="rounded-full border border-black/20 px-5 py-2.5 text-sm font-semibold"
            >
              For schools &amp; organisations
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
