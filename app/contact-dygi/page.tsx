import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { socialLinks } from '@/lib/social';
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
            <h2 className="font-label text-xl font-semibold uppercase">Business & partnerships</h2>
            <p className="mt-2 text-muted">
              Sponsorship, hosting a program, hiring graduates, or press.
            </p>
            <p className="mt-4 text-sm font-semibold text-link">Start a conversation →</p>
          </Link>
          <Link
            href="/contact-dygi/enroll"
            className="cut border border-line bg-panel p-8 transition hover:shadow-card"
          >
            <h2 className="font-label text-xl font-semibold uppercase">Youth & families</h2>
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

        <nav aria-label="Social" className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="font-label text-xs uppercase tracking-[0.08em] text-muted">Follow</span>
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`DYGI on ${social.label}`}
              className="font-label text-xs uppercase tracking-[0.08em] text-accent-ink underline decoration-transparent underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-current"
            >
              {social.label}
            </a>
          ))}
        </nav>
      </section>
    </>
  );
}
