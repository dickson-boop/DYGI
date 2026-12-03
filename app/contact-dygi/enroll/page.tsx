import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Youth & family signup',
  description:
    'Register interest in DYGI programs, or ask a question about ages, locations, and schedules.',
  alternates: { canonical: '/contact-dygi/enroll' },
};

export default function EnrollPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Youth & family signup"
        intro="Register interest in a program, or ask us anything about ages, locations, and schedules."
      />

      <section className="mx-auto max-w-3xl px-4 py-16">
        <ContactForm variant="enroll" />

        <div className="mt-10 rounded-xl border border-line bg-line/20 p-6 text-sm text-muted">
          <p className="font-semibold text-ink">What happens next</p>
          <p className="mt-1">
            We reply within two business days with the next start date and the closest location. We
            only collect what we need to answer you — see our{' '}
            <Link href="/privacy" className="font-semibold text-orange-dark underline">
              privacy policy
            </Link>
            .
          </p>
        </div>

        <p className="mt-8 text-sm text-muted">
          Prefer email?{' '}
          <a href="mailto:hello@dygi.org" className="font-semibold text-orange-dark underline">
            hello@dygi.org
          </a>
        </p>
      </section>
    </>
  );
}
