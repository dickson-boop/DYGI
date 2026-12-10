import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { getHomeData } from '@/lib/sanity/queries';

export const metadata: Metadata = {
  title: 'Mission & Impact',
  description:
    'DYGI harnesses gaming and technology to equip youth with career-ready digital skills, mentorship, and access to opportunity.',
  alternates: { canonical: '/about-dygi' },
};

export const revalidate = 300;

export default async function AboutPage() {
  const { showMetrics, metrics } = await getHomeData();

  return (
    <>
      <PageHeader
        eyebrow="About DYGI"
        title="Gaming as a pathway to tech careers"
        intro="We harness the power of gaming and fun to certify youth with digital skills that prepare them for a tech-driven career."
      >
        <Link
          href="/programs"
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
        >
          Explore programs
        </Link>
        <Link
          href="/donate"
          className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          Support our work
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-label text-2xl font-semibold normal-case">The case for change</h2>
            <p className="mt-3 text-muted">
              Talented young people are kept out of tech by obstacles that have nothing to do with
              ability — access to equipment, mentorship, and industry connections. DYGI closes that
              gap with hands-on training, dedicated mentors, and a pathway from first workshop to
              first role.
            </p>
            <p className="mt-3 text-muted">
              We stay involved after placement, because getting the job is not the same as thriving
              in it.
            </p>
          </div>
          <div>
            <h2 className="font-label text-2xl font-semibold normal-case">How we work</h2>
            <ul className="mt-3 space-y-3 text-muted">
              <li>
                <strong className="text-ink">Gamified learning.</strong> We turn technical skills into
                game-like challenges so motivation comes from the work itself.
              </li>
              <li>
                <strong className="text-ink">Real mentorship.</strong> Professionals help students
                refine skills, build resumes, and open doors.
              </li>
              <li>
                <strong className="text-ink">Community locations.</strong> We deliver in partner
                spaces across the Twin Cities, where youth already are.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FR-16 / D-07: renders only when the CMS toggle is on AND a metric is verified. */}
      {showMetrics ? (
        <section aria-labelledby="impact" className="border-y border-line bg-line/20">
          <div className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
            <h2 id="impact" className="font-label text-xs normal-case tracking-[0.08em] text-muted">
              Our impact
            </h2>
            <dl className="mt-6 grid gap-8 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric._id}>
                  <dd className="font-display text-4xl normal-case">{metric.value}</dd>
                  <dt className="mt-1 text-sm text-muted">
                    {metric.label}
                    {metric.period ? <span> {metric.period}</span> : null}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      <div className="pt-16">
        <CtaBand
          title="Help us reach more youth"
          body="Every donation funds equipment, mentorship, and time in a community space."
          primaryHref="/donate"
          primaryLabel="Donate"
          secondaryHref="/volunteer"
          secondaryLabel="Volunteer with us"
        />
      </div>
    </>
  );
}
