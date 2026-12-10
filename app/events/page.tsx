import type { Metadata } from 'next';
import Image from 'next/image';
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
    <ul className="cut surface-card divide-y divide-line border border-line px-5">
      {events.map((event) => (
        <li key={event._id} className="py-5">
          <article className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h3 className="font-label text-lg font-semibold normal-case">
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

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <h2 className="font-label text-2xl font-semibold normal-case">Upcoming</h2>
        {upcoming.length > 0 ? (
          <div className="mt-4">
            <EventList events={upcoming} />
          </div>
        ) : (
          <div className="mt-4 cut surface-card border border-line p-8">
            <p className="font-semibold">Nothing on the calendar right now</p>
            <p className="mt-2 max-w-xl text-muted">
              New events are announced here and in the news feed. Want us at your venue?{' '}
              <Link href="/partner" className="font-semibold text-link underline">
                Partner with us
              </Link>
              .
            </p>
          </div>
        )}

        {past.length > 0 ? (
          <div className="mt-14">
            <h2 className="font-label text-2xl font-semibold normal-case">Past events</h2>
            <div className="mt-4">
              <EventList events={past} past />
            </div>
          </div>
        ) : null}
      </section>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] pb-16">
        <div className="grid items-center gap-8 border-t border-line pt-10 md:grid-cols-[1fr_1.1fr]">
          <div className="cut overflow-hidden border border-line">
            <Image
              src="/photos/community-kids.jpg"
              alt="Young people at a DYGI community event"
              width={1400}
              height={2099}
              sizes="(max-width: 768px) 100vw, 45vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <p className="font-label text-xs normal-case tracking-[0.12em] text-accent-ink">
              Recent event
            </p>
            <h2 className="mt-2 font-label text-2xl font-semibold normal-case leading-none lg:text-3xl">
              DYGI at the Minnesota State Fair
            </h2>
            <p className="mt-3 max-w-xl text-muted">
              Twelve days with YWCA St. Paul, gaming stations, and conversations with families
              about programs, the Drive and the app.
            </p>
            <Link
              href="/events/state-fair"
              className="mt-5 inline-block font-label text-sm normal-case tracking-[0.06em] text-accent-ink hover:text-accent-hover"
            >
              See the recap and volunteer list →
            </Link>
          </div>
        </div>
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
