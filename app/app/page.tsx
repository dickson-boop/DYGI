import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { YouTubeFacade } from '@/components/YouTubeFacade';

export const metadata: Metadata = {
  title: 'DYGI App',
  description:
    'Download the DYGI app — free on iOS and Android. Track achievements, discover courses, connect with mentors and build a portfolio employers can see.',
  alternates: { canonical: '/app' },
};

const APP_STORE_URL = 'https://apps.apple.com/us/app/dygi/id6755815673';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.dygi';

const storeBadge =
  'cut flex items-center gap-3 bg-ink px-5 py-3.5 text-canvas transition-opacity hover:opacity-90';

export default function AppPage() {
  return (
    <>
      <PageHeader
        eyebrow="DYGI App"
        title="The community in your pocket"
        intro="Track your achievements, discover courses, connect with mentors and build a portfolio employers can see. Free on iOS and Android."
      >
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Download DYGI on the App Store"
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
        >
          Download for iPhone
        </a>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Get DYGI on Google Play"
          className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          Get it on Google Play
        </a>
      </PageHeader>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="cut overflow-hidden border border-line">
            <YouTubeFacade id="zEWTglRQLQw" title="DYGI Mobile App" meta="1:24" />
          </div>
          <div>
            <h2 className="font-label text-2xl font-semibold normal-case">What you get</h2>
            <ul className="mt-3 space-y-2 text-muted">
              <li>• Achievements, skills and certifications in one portfolio</li>
              <li>• Courses in cybersecurity, web development and design</li>
              <li>• Mentor matching with professionals who understand gaming</li>
              <li>• Event announcements and reminders from partner sites</li>
            </ul>

            <h2 className="mt-8 font-label text-2xl font-semibold normal-case">Get the app</h2>
            <p className="mt-2 text-muted">
              Free to download. Available now for iPhone and Android.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Download DYGI on the App Store"
                className={storeBadge}
              >
                <span>
                  <span className="block font-label text-[10px] normal-case tracking-[0.12em]">
                    Download on the
                  </span>
                  <span className="block font-label text-lg font-semibold normal-case leading-none">App Store</span>
                </span>
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Get DYGI on Google Play"
                className={storeBadge}
              >
                <span>
                  <span className="block font-label text-[10px] normal-case tracking-[0.12em]">
                    Get it on
                  </span>
                  <span className="block font-label text-lg font-semibold normal-case leading-none">Google Play</span>
                </span>
              </a>
            </div>
            <p className="mt-4 font-label text-xs normal-case tracking-[0.08em] text-muted">
              Free · iPhone and Android
            </p>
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
