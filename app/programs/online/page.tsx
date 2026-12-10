import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Online programs',
  description:
    'Three free online programs in the DYGI app: game design, coding, and AI fundamentals.',
  alternates: { canonical: '/programs/online' },
};

const courses = [
  {
    name: 'Game Design 101',
    body: 'From first idea to playable prototype — learn how games are built and ship your own.',
    tag: 'Free · in the app',
  },
  {
    name: 'Coding Foundations',
    body: 'Python and web basics through short, game-like challenges that build real fluency.',
    tag: 'Free · in the app',
  },
  {
    name: 'AI Explorers',
    body: 'How models work, what they can and cannot do, and where the jobs are heading.',
    tag: 'Free · in the app',
  },
];

export default function OnlineProgramsPage() {
  return (
    <>
      <section className="bg-panel px-5 pb-16 pt-20 lg:px-[clamp(20px,5vw,72px)] lg:pb-20 lg:pt-24">
        <div className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px]">
          <p className="font-label text-[15px] normal-case tracking-[0.18em] text-accent-ink">Programs</p>
          <h1 className="mt-4 max-w-[820px] font-display text-[48px] normal-case leading-[0.95] lg:text-[clamp(52px,6vw,88px)]">
            Three free programs, in your pocket
          </h1>
          <p className="mt-6 max-w-[620px] text-lg leading-relaxed text-ink/80">
            Self-paced online learning inside the DYGI app, built on the same game-first approach we
            use in person.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/app"
              className="cut bg-accent px-7 py-4 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
            >
              Get the app
            </Link>
            <Link
              href="/programs"
              className="cut border border-[#3A322B] px-7 py-4 font-label text-base font-bold normal-case tracking-[0.06em] text-ink"
            >
              See all programs
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 py-16 lg:px-[clamp(20px,5vw,72px)] lg:py-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <li key={course.name} className="cut border border-line bg-panel p-6">
              <p className="font-label text-xs normal-case tracking-[0.08em] text-accent-ink">
                {course.tag}
              </p>
              <h2 className="mt-3 font-label text-2xl font-semibold normal-case leading-none">{course.name}</h2>
              <p className="mt-3 text-base leading-relaxed text-ink/75">{course.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">
          Online programs are free and open to ages 13+. A parent or guardian email is required to
          create an account.
        </p>
      </section>
    </>
  );
}
