import type { Metadata } from 'next';
import { LegalLayout } from '@/components/LegalLayout';

export const metadata: Metadata = {
  title: 'Child Safeguarding',
  description:
    'DYGI’s safeguarding commitments for programs, events, and DYGI Drive bookings involving young people.',
  alternates: { canonical: '/safeguarding' },
};

export default function SafeguardingPage() {
  return (
    <LegalLayout title="Child Safeguarding">
      <p>
        DYGI works with young people, so safeguarding is not a policy we point at — it is how sessions
        are run.
      </p>

      <h2>Our commitments</h2>
      <ul>
        <li>Programs are supervised by staff and vetted volunteers at all times.</li>
        <li>A responsible adult from the hosting organisation is present for group bookings.</li>
        <li>Staff and volunteers understand how to raise a concern, and concerns are acted on promptly.</li>
        <li>Photography and filming happen only where consent has been recorded.</li>
      </ul>

      <h2>Data minimisation</h2>
      <p>
        For bookings and signups we ask only for what we need: a guardian&rsquo;s contact details and
        the young person&rsquo;s first name and age. We do not sell data and we do not use youth
        information for advertising.
      </p>

      <h2>Reporting a concern</h2>
      <p>
        If you have a safeguarding concern about a DYGI session, contact us immediately at{' '}
        <a href="mailto:hello@dygi.org" className="font-semibold text-orange-dark underline">
          hello@dygi.org
        </a>
        . If someone is in immediate danger, contact emergency services first.
      </p>

      <h2>Review</h2>
      <p>
        This page is reviewed as part of program planning and after any incident. It is published so
        families and partners can see the standard we hold ourselves to.
      </p>
    </LegalLayout>
  );
}
