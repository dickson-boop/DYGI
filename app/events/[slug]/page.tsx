import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getEvent } from '@/lib/sanity/content';
import { formatDateTime } from '@/lib/format';

export const revalidate = 300;

type Params = { params: { slug: string } };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const event = await getEvent(params.slug);
  if (!event) return { title: 'Event not found' };

  return {
    title: event.title,
    description: `${event.title} — ${formatDateTime(event.start, event.end)}`,
    alternates: { canonical: `/events/${event.slug}` },
  };
}

export default async function EventPage({ params }: Params) {
  const event = await getEvent(params.slug);
  if (!event) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-muted">Event</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">{event.title}</h1>

      <dl className="mt-6 space-y-2 text-muted">
        <div>
          <dt className="sr-only">When</dt>
          <dd>
            <time dateTime={event.start}>{formatDateTime(event.start, event.end)}</time>
          </dd>
        </div>
        {event.locationName ? (
          <div>
            <dt className="sr-only">Where</dt>
            <dd>{event.locationName}</dd>
          </div>
        ) : null}
      </dl>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/events"
          className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold hover:bg-line/60"
        >
          ← All events
        </Link>
        <Link
          href="/contact-dygi"
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
        >
          Ask about this event
        </Link>
      </div>
    </article>
  );
}
