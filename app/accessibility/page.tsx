import type { Metadata } from 'next';
import { LegalLayout } from '@/components/LegalLayout';

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description:
    'DYGI aims to meet WCAG 2.2 AA. Tell us if something is hard to use and we will fix it.',
  alternates: { canonical: '/accessibility' },
};

export default function AccessibilityPage() {
  return (
    <LegalLayout title="Accessibility Statement">
      <p>
        We want every family, young person, and partner to be able to use this site and take part in
        our programs.
      </p>

      <h2>Our target</h2>
      <p>
        This site is being built to meet <strong className="text-ink">WCAG 2.2 AA</strong>: readable
        contrast, full keyboard access, visible focus, labelled forms, and text alternatives for
        images.
      </p>

      <h2>What we have done</h2>
      <ul>
        <li>Brand colours are used only in combinations that pass AA contrast.</li>
        <li>Every interactive element is reachable by keyboard, with a visible focus ring.</li>
        <li>Forms use real labels, not placeholder text.</li>
        <li>Motion respects the operating system&rsquo;s reduced-motion setting.</li>
      </ul>

      <h2>Known limitations</h2>
      <ul>
        <li>Some archived images may still lack descriptive alt text while the library is migrated.</li>
        <li>Third-party payment pages are outside our direct control, though we choose providers with accessibility commitments.</li>
      </ul>

      <h2>Tell us about a barrier</h2>
      <p>
        If something is hard to use, tell us and we will fix it — and we will provide the information
        you need another way in the meantime.
      </p>
      <p>
        Email <a href="mailto:hello@dygi.org" className="font-semibold text-orange-dark underline">hello@dygi.org</a>{' '}
        with the page and what happened. We aim to respond within two business days.
      </p>
    </LegalLayout>
  );
}
