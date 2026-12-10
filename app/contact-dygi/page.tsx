import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { SocialLinks } from '@/components/SocialLinks';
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

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          <Link
            href="/contact-dygi/business"
            className="cut border border-line bg-panel p-8 transition hover:shadow-card"
          >
            <h2 className="font-label text-xl font-semibold normal-case">Business & partnerships</h2>
            <p className="mt-2 text-muted">
              Sponsorship, hosting a program, hiring graduates, or press.
            </p>
            <p className="mt-4 text-sm font-semibold text-link">Start a conversation →</p>
          </Link>
          <Link
            href="/contact-dygi/enroll"
            className="cut border border-line bg-panel p-8 transition hover:shadow-card"
          >
            <h2 className="font-label text-xl font-semibold normal-case">Youth & families</h2>
            <p className="mt-2 text-muted">
              Program signups, ages, locations, and questions from parents and guardians.
            </p>
            <p className="mt-4 text-sm font-semibold text-link">Register interest →</p>
          </Link>
        </div>

        <div className="mt-12 cut border border-line bg-line/20 p-6 text-sm text-muted">
          Prefer email? Reach us at{' '}
          <a href="mailto:hello@dygi.org" className="font-semibold text-link underline">
            hello@dygi.org
          </a>{' '}
          and we will route it to the right person. Our site is{' '}
          <a href={siteUrl} className="font-semibold text-link underline">
            dygi.org
          </a>
          .
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <span className="font-label text-xs normal-case tracking-[0.08em] text-muted">Follow</span>
          <SocialLinks showLabels />
        </div>
      </section>
    </>
  );
}
