import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Donate',
  description:
    'Support DYGI with a tax-deductible donation. Every gift funds equipment, mentorship, and time in community spaces.',
  alternates: { canonical: '/donate' },
};

const amounts = [
  { amount: '$25', impact: 'One student session' },
  { amount: '$100', impact: 'A month of mentorship' },
  { amount: '$500', impact: 'A full cohort workshop' },
  { amount: '$1,000', impact: 'Equipment for a location' },
];

export default function DonatePage() {
  return (
    <>
      <PageHeader
        eyebrow="Donate"
        title="Fund the next generation"
        intro="Your gift pays for equipment, mentorship hours, and time in the community spaces where youth already are."
      >
        <Link
          href="/contact-dygi"
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
        >
          Give now
        </Link>
        <Link
          href="/get-involved"
          className="rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
        >
          Sponsor instead
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-2xl font-bold">What your gift does</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {amounts.map((item) => (
            <li key={item.amount} className="rounded-xl border border-line p-6">
              <p className="font-display text-2xl font-bold text-navy">{item.amount}</p>
              <p className="mt-1 text-sm text-muted">{item.impact}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-xl border border-line bg-line/20 p-6">
          <h2 className="font-display text-lg font-bold">Checkout opens at launch</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Secure card donations go live with the launch. To give today, contact us and we will send
            a secure payment link. DYGI is a 501(c)(3) nonprofit, and gifts are tax-deductible
            through our partnership with the Minneapolis Foundation.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/contact-dygi"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
            >
              Request a payment link
            </Link>
            <a
              href="mailto:hello@dygi.org"
              className="rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-semibold hover:bg-line/60"
            >
              Email us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
