import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalLayout } from '@/components/LegalLayout';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How DYGI collects, uses, and protects personal information, including youth data.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        DYGI (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a youth-serving nonprofit. This policy explains what we collect,
        why we collect it, and what we do with it.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Contact details you submit through our forms (name, email, phone).</li>
        <li>
          For program signups: the youth&rsquo;s first name and age. We deliberately do not ask for more
          than we need to place a young person in a session.
        </li>
        <li>Consent records — what you agreed to, the version of the text, and when.</li>
        <li>Aggregate analytics about how the site is used (never used to identify a child).</li>
      </ul>

      <h2>Why we collect it</h2>
      <ul>
        <li>To answer your inquiry and arrange programs or bookings.</li>
        <li>To keep young people safe and to contact a parent or guardian when needed.</li>
        <li>To meet our obligations as a nonprofit, including tax documentation for donations.</li>
      </ul>

      <h2>Children&rsquo;s data</h2>
      <p>
        We collect the minimum necessary for participation. We do not sell data, and we do not use
        youth information for advertising. Where consent is required, it is obtained from a parent or
        legal guardian before a young person participates.
      </p>

      <h2>Retention</h2>
      <p>
        Inquiry records are retained for as long as needed to respond and to maintain a record of
        program participation, then deleted or anonymised. Consent records are retained for
        verification.
      </p>

      <h2>Who we share with</h2>
      <p>
        We use service providers for hosting, content management, payments, and email delivery. They
        process data on our instructions. We do not sell personal information.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us what we hold about you, request a correction, or ask us to delete it. Email{' '}
        <a href="mailto:hello@dygi.org" className="font-semibold text-orange-dark underline">
          hello@dygi.org
        </a>
        .
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy go to{' '}
        <a href="mailto:hello@dygi.org" className="font-semibold text-orange-dark underline">
          hello@dygi.org
        </a>{' '}
        — or use our{' '}
        <Link href="/contact-dygi" className="font-semibold text-orange-dark underline">
          contact page
        </Link>
        .
      </p>
    </LegalLayout>
  );
}
