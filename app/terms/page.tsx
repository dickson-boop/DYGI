import type { Metadata } from 'next';
import { LegalLayout } from '@/components/LegalLayout';

export const metadata: Metadata = {
  title: 'Terms & Booking Policy',
  description:
    'Terms of use for dygi.org, plus the DYGI Drive booking and refund policy.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms & Booking Policy">
      <p>
        These terms cover your use of dygi.org and any booking you make with DYGI, including DYGI
        Drive.
      </p>

      <h2>Bookings</h2>
      <ul>
        <li>A booking is confirmed only when the deposit has been paid and you receive a confirmation email.</li>
        <li>The deposit is applied to the total cost of the booking; the balance is due at the event unless agreed otherwise in writing.</li>
        <li>Please tell us in advance about access requirements, power, and expected headcount so we can staff appropriately.</li>
      </ul>

      <h2>Changes and cancellations</h2>
      <ul>
        <li>
          <strong className="text-ink">Deposits are refundable until 7 days before the booked date.</strong>{' '}
          After that the deposit is non-refundable, because staffing and equipment are committed.
        </li>
        <li>If you need to move a date, contact us as early as possible; we will move the booking where availability allows.</li>
        <li>If DYGI has to cancel, we will offer a new date or a full refund of the deposit.</li>
      </ul>

      <h2>At the event</h2>
      <ul>
        <li>A responsible adult must be present for youth groups.</li>
        <li>Equipment is for supervised use; DYGI staff direct setup and operation.</li>
        <li>We may photograph or film sessions for program reporting only where consent has been recorded.</li>
      </ul>

      <h2>Website use</h2>
      <p>
        Content on this site belongs to DYGI or is used with permission. Do not copy it for commercial
        use without asking. Links to third-party services (for example, payment processing) are
        governed by those providers&rsquo; terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about a booking: <a href="mailto:hello@dygi.org" className="font-semibold text-orange-dark underline">hello@dygi.org</a>.
      </p>
    </LegalLayout>
  );
}
