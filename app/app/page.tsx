import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';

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
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
        >
          Ask about the app
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="flex aspect-video items-center justify-center rounded-xl border border-line bg-line/30">
            {/* Video renders here once a captioned asset exists (FR-05). Never a broken embed. */}
            <p className="px-6 text-center text-sm text-muted">
              Promo video coming soon
              <br />
              A captioned walkthrough will live here.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">What it does</h2>
            <ul className="mt-3 space-y-2 text-muted">
              <li>• Session schedules and reminders</li>
              <li>• Challenges and progress between workshops</li>
              <li>• Community updates and event announcements</li>
            </ul>

            <h2 className="mt-8 font-display text-2xl font-bold">Get the app</h2>
            <p className="mt-2 text-muted">
              Store links are published only once verified — no dead buttons. Until then, ask us and
              we will send the current link.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <span className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold text-muted">
                App Store — coming soon
              </span>
              <span className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold text-muted">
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
