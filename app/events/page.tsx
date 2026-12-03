import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { getUpcomingEvents, getPastEvents, type EventItem } from '@/lib/sanity/content';
import { formatDateTime } from '@/lib/format';

export const metadata: Metadata = {
  title: 'Events',
  description:
    'Upcoming DYGI events, tournaments, and community sessions across Minneapolis and Saint Paul.',
  alternates: { canonical: '/events' },
};

export const revalidate = 300;

function EventList({ events, past }: { events: EventItem[]; past?: boolean }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {events.map((event) => (
        <li key={event._id} className="py-5">
          <article className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold">
                <Link href={`/events/${event.slug}`} className="hover:underline">
                  {event.title}
                </Link>
              </h3>
              {event.locationName ? (
                <p className="text-sm text-muted">{event.locationName}</p>
              ) : null}
            </div>
            <p className="text-sm text-muted">
              <time dateTime={event.start}>{formatDateTime(event.start, event.end)}</time>
              {past ? <span className="ml-2 rounded bg-line/60 px-2 py-0.5 text-xs">Past</span> : null}
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}

export default async function EventsPage() {
  const [upcoming, past] = await Promise.all([getUpcomingEvents(), getPastEvents()]);

  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Come play with us"
        intro="Tournaments, workshops, and community sessions across the Twin Cities."
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-2xl font-bold">Upcoming</h2>
        {upcoming.length > 0 ? (
          <div className="mt-4">
            <EventList events={upcoming} />
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-line p-8">
            <p className="font-semibold">Nothing on the calendar right now</p>
            <p className="mt-2 max-w-xl text-muted">
              New events are announced here and in the news feed. Want us at your venue?{' '}
              <Link href="/partner" className="font-semibold text-orange-dark underline">
                Partner with us
              </Link>
              .
            </p>
          </div>
        )}

        {past.length > 0 ? (
          <div className="mt-14">
            <h2 className="font-display text-2xl font-bold">Past events</h2>
            <div className="mt-4">
              <EventList events={past} past />
            </div>
          </div>
        ) : null}
      </section>

      <CtaBand
        title="Want DYGI at your event?"
        body="Bring the gaming and tech experience to your school, club, or community day."
        primaryHref="/partner"
        primaryLabel="Partner with us"
        secondaryHref="/dygi-drive"
        secondaryLabel="Book the Drive"
      />
    </>
  );
}
