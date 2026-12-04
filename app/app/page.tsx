import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { YouTubeFacade } from '@/components/YouTubeFacade';

export const metadata: Metadata = {
  title: 'DYGI App',
  description:
    'The DYGI app brings gaming, learning, and community together. App Store and Google Play links are verified before publishing.',
  alternates: { canonical: '/app' },
};

export default function AppPage() {
  return (
    <>
      <PageHeader
        eyebrow="DYGI App"
        title="The community in your pocket"
        intro="Play, learn, and stay connected between sessions. Downloads and verified store links arrive at launch."
      >
        <Link
          href="/contact-dygi"
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
        >
          Ask about the app
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="cut overflow-hidden border border-line">
            <YouTubeFacade id="zEWTglRQLQw" title="DYGI Mobile App" meta="1:24" />
          </div>
          <div>
            <h2 className="font-display text-2xl uppercase">What it does</h2>
            <ul className="mt-3 space-y-2 text-muted">
              <li>• Session schedules and reminders</li>
              <li>• Challenges and progress between workshops</li>
              <li>• Community updates and event announcements</li>
            </ul>

            <h2 className="mt-8 font-display text-2xl uppercase">Get the app</h2>
            <p className="mt-2 text-muted">
              Store links are published only once verified — no dead buttons. Until then, ask us and
              we will send the current link.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <span className="cut border border-line px-4 py-2.5 font-label text-xs uppercase tracking-[0.06em] text-muted">
                App Store — coming soon
              </span>
              <span className="cut border border-line px-4 py-2.5 font-label text-xs uppercase tracking-[0.06em] text-muted">
                Google Play — coming soon
              </span>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Bring the app to your group"
        body="We onboard cohorts at partner locations and walk families through setup."
        primaryHref="/partner"
        primaryLabel="Partner with us"
        secondaryHref="/programs"
        secondaryLabel="See programs"
      />
    </>
  );
}
