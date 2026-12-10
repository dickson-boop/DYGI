import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';
import { CtaBand } from '@/components/CtaBand';
import { getTeam, type TeamMember } from '@/lib/sanity/content';

export const metadata: Metadata = {
  title: 'Our Team',
  description:
    'Meet the people behind DYGI — leadership, program staff, and advisors working to open tech pathways for youth.',
  alternates: { canonical: '/dygi-team' },
};

export const revalidate = 300;

/** Public roster with headshots from the build-kit; used until Sanity has team docs. */
type TeamCard = TeamMember & { photo?: string };

const fallbackTeam: TeamCard[] = [
  { _id: 'f1', name: 'Hal Reynolds', role: 'Founder & CEO', photo: '/team/hal-head.jpg' },
  { _id: 'f2', name: 'Dan White', role: 'Co-Founder & Board of Advisors', photo: '/team/dan-head.jpg' },
  {
    _id: 'f3',
    name: 'Lauren Reynolds',
    role: 'Sr. VP Partnerships & Employer Services',
    photo: '/team/lauren-head.jpg',
  },
  {
    _id: 'f4',
    name: 'Rayna Taylor',
    role: 'Director of Marketing & Digital Content Design',
    photo: '/team/rayna-head.jpg',
  },
  { _id: 'f5', name: 'David Le', role: 'Events Director', photo: '/team/david-head.jpg' },
  { _id: 'f6', name: 'Brandon Lutz', role: 'Operations Manager', photo: '/team/brandon-head.jpg' },
  {
    _id: 'f7',
    name: 'Lenny Silbernagle',
    role: 'Deployment Manager',
    photo: '/team/lenny-head.jpg',
  },
];

/** Public advisors, shown as a secondary group. */
const advisors = [
  'Andrea Wood — President & CEO, Association of Corporate Citizenship Professionals',
  'Steve Buchanan — Technology Leader, Jamf',
  'Joe Berg — President, Data Stream',
  'Sam Ndely — Program Officer, The Minneapolis Foundation',
  'Adam Thao — Strategy & Performance Consultant, Xcel Energy',
];

export default async function TeamPage() {
  const fromCms = await getTeam();
  const team: TeamCard[] = fromCms.length > 0 ? (fromCms as TeamCard[]) : fallbackTeam;

  return (
    <>
      <PageHeader
        eyebrow="Our team"
        title="Meet the team that makes the magic happen"
        intro="Staff, leadership, and advisors building pathways from gaming to careers."
      />

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)] py-16">
        <h2 className="sr-only">Staff</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <li key={member._id} className="cut surface-card overflow-hidden border border-line transition-colors hover:border-accent/60">
              {member.photo ? (
                <Image
                  src={member.photo}
                  alt={`${member.name}${member.role ? ` — ${member.role}` : ''}`}
                  width={1024}
                  height={1535}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 380px"
                  className="aspect-[3/4] w-full object-cover"
                />
              ) : (
                <div className="aspect-[3/4] w-full bg-[#173A4F]" aria-hidden="true" />
              )}
              <div className="p-5">
                <h3 className="font-label text-xl font-semibold normal-case leading-none">{member.name}</h3>
                {member.role ? <p className="mt-1 text-sm text-ink/70">{member.role}</p> : null}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <h2 className="font-label text-2xl font-semibold normal-case">Board of advisors</h2>
          <ul className="mt-4 space-y-2 text-muted">
            {advisors.map((advisor) => (
              <li key={advisor}>{advisor}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Work with us"
        body="Whether you mentor, teach, or build — there is a place for you at DYGI."
        primaryHref="/volunteer"
        primaryLabel="Volunteer"
        secondaryHref="/contact-dygi/business"
        secondaryLabel="Partner with us"
      />
    </>
  );
}
