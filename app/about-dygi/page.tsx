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
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
        >
          Explore programs
        </Link>
        <Link
          href="/donate"
          className="rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
        >
          Support our work
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold">The case for change</h2>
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
            <h2 className="font-display text-2xl font-bold">How we work</h2>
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
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 id="impact" className="text-sm font-semibold uppercase tracking-wide text-muted">
              Our impact
            </h2>
            <dl className="mt-6 grid gap-8 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric._id}>
                  <dd className="font-display text-4xl font-bold">{metric.value}</dd>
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
