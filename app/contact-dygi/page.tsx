import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact DYGI about partnerships, programs, or booking the Drive. Business and family inquiries have separate routes.',
  alternates: { canonical: '/contact-dygi' },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's work together"
        intro="Pick the route that fits, so your message reaches the right person the first time."
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          <Link
            href="/contact-dygi/business"
            className="rounded-xl border border-line p-8 transition hover:shadow-card"
          >
            <h2 className="font-display text-xl font-bold">Business & partnerships</h2>
            <p className="mt-2 text-muted">
              Sponsorship, hosting a program, hiring graduates, or press.
            </p>
            <p className="mt-4 text-sm font-semibold text-orange-dark">Start a conversation →</p>
          </Link>
          <Link
            href="/contact-dygi/enroll"
            className="rounded-xl border border-line p-8 transition hover:shadow-card"
          >
            <h2 className="font-display text-xl font-bold">Youth & families</h2>
            <p className="mt-2 text-muted">
              Program signups, ages, locations, and questions from parents and guardians.
            </p>
            <p className="mt-4 text-sm font-semibold text-orange-dark">Register interest →</p>
          </Link>
        </div>

        <div className="mt-12 rounded-xl border border-line bg-line/20 p-6 text-sm text-muted">
          Prefer email? Reach us at{' '}
          <a href="mailto:hello@dygi.org" className="font-semibold text-orange-dark underline">
            hello@dygi.org
          </a>{' '}
          and we will route it to the right person. Our site is{' '}
          <a href={siteUrl} className="font-semibold text-orange-dark underline">
            dygi.org
          </a>
          .
        </div>
      </section>
    </>
  );
}
