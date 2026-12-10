import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';

export const metadata: Metadata = {
  title: 'Volunteer & Internships',
  description:
    'Volunteer or intern with DYGI — IT support, social media, event management, design, and digital literacy.',
  alternates: { canonical: '/volunteer' },
};

const roles = [
  { title: 'IT Support', body: 'Keep devices, networks, and gaming setups running at sessions.' },
  { title: 'Social Media Marketing', body: 'Tell the story of what youth build and achieve.' },
  { title: 'Event Management', body: 'Help run tournaments, community days, and the Drive.' },
  { title: 'Graphic Design', body: 'Create materials that make the work visible and inviting.' },
  { title: 'Web & Digital Literacy', body: 'Teach practical skills youth can use immediately.' },
  { title: 'Soft Skill Development', body: 'Coach communication, teamwork, and confidence.' },
];

export default function VolunteerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get involved"
        title="Volunteer or intern with DYGI"
        intro="Whether you mentor, teach, or build — there is a place for you. Time and skills are as valuable as funding."
      >
        <Link
          href="/contact-dygi"
          className="cut bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
        >
          Apply to volunteer
        </Link>
        <Link
          href="/dygi-team"
          className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-on-dark transition-colors hover:border-accent"
        >
          Meet the team
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <h2 className="font-label text-2xl font-semibold normal-case">Where we need help</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role) => (
            <li key={role.title} className="cut border border-line p-6">
              <h3 className="font-semibold">{role.title}</h3>
              <p className="mt-2 text-sm text-muted">{role.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 cut border border-line bg-line/20 p-6">
          <h2 className="font-label text-lg font-semibold normal-case">How to apply</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Applications open at launch. Until the form is live, email us with the role you are
            interested in and a line about your experience — we read every message.
          </p>
          <p className="mt-3 text-sm text-muted">
            Reach us through the{' '}
            <Link href="/contact-dygi" className="font-semibold text-link underline">
              contact page
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand
        title="Prefer to give instead?"
        body="Donations fund equipment, mentorship hours, and time in community spaces."
        primaryHref="/donate"
        primaryLabel="Donate"
        secondaryHref="/get-involved"
        secondaryLabel="Sponsor DYGI"
      />
    </>
  );
}
