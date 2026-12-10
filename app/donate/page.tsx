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
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
        >
          Give now
        </Link>
        <Link
          href="/get-involved"
          className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          Sponsor instead
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <h2 className="font-label text-2xl font-semibold normal-case">What your gift does</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {amounts.map((item) => (
            <li key={item.amount} className="cut border border-line p-6">
              <p className="font-display text-2xl text-link normal-case">{item.amount}</p>
              <p className="mt-1 text-sm text-muted">{item.impact}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 cut border border-line bg-line/20 p-6">
          <h2 className="font-label text-lg font-semibold normal-case">Checkout opens at launch</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Secure card donations go live with the launch. To give today, contact us and we will send
            a secure payment link. DYGI is a 501(c)(3) nonprofit, and gifts are tax-deductible
            through our partnership with the Minneapolis Foundation.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/contact-dygi"
              className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
            >
              Request a payment link
            </Link>
            <a
              href="mailto:hello@dygi.org"
              className="cut border border-[#3A322B] bg-panel px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-ink transition-colors hover:border-accent"
            >
              Email us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
