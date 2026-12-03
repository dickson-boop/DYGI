import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Business & partnerships',
  description:
    'Sponsorship, program hosting, hiring, and press inquiries for DYGI.',
  alternates: { canonical: '/contact-dygi/business' },
};

export default function BusinessContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Business & partnerships"
        intro="Sponsorship, hosting a program, hiring our graduates, or press — tell us what you need."
      />

      <section className="mx-auto max-w-3xl px-4 py-16">
        <ContactForm variant="business" />

        <div className="mt-10 rounded-xl border border-line bg-line/20 p-6 text-sm text-muted">
          <p className="font-semibold text-ink">Prefer email?</p>
          <p className="mt-1">
            Write to{' '}
            <a href="mailto:hello@dygi.org" className="font-semibold text-orange-dark underline">
              hello@dygi.org
            </a>{' '}
            and we will route it to partnerships.
          </p>
        </div>

        <p className="mt-8 text-sm text-muted">
          Looking to book the gaming van instead?{' '}
          <Link href="/dygi-drive" className="font-semibold text-orange-dark underline">
            See DYGI Drive
          </Link>
          .
        </p>
      </section>
    </>
  );
}
