import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { HeroMedia } from '@/components/HeroMedia';
import { DriveRoad } from '@/components/DriveRoad';
import { YouTubeFacade } from '@/components/YouTubeFacade';
import { youtubeChannelUrl } from '@/lib/social';
import { getHomeData } from '@/lib/sanity/queries';

export const metadata: Metadata = {
  title: 'Same game. Brighter futures.',
  description:
    'DYGI turns the games young people love into real skills in coding, game design, AI and technology. Book the DYGI Drive, find a program, or support the work.',
  alternates: { canonical: '/' },
};

export const revalidate = 300;

const audiences = [
  {
    n: '01',
    label: 'Families',
    title: 'Find a program near you',
    body: 'Mentorship, technology and gamified learning that leads somewhere real.',
    href: '/programs',
  },
  {
    n: '02',
    label: 'Students',
    title: 'Level up your skills',
    body: 'Three free online programs in the DYGI app, plus academies at partner sites.',
    href: '/programs/online',
  },
  {
    n: '03',
    label: 'Partners & donors',
    title: 'Invest in what is next',
    body: 'Sponsor the Drive, host an academy, or back the next generation of tech leaders.',
    href: '/get-involved',
  },
];

const driveFacts = [
  { value: '8', label: 'gaming PCs, keyboards and mice' },
  { value: '2', label: 'DYGI staff at every party' },
  { value: 'Starlink', label: 'internet on board' },
  { value: 'Heated', label: 'and cooled, all year' },
];

const videos = [
  { id: '_72nMPDgbeI', title: 'DYGI, Introducing Us', len: '2:29' },
  { id: 'zEWTglRQLQw', title: 'DYGI Mobile App', len: '1:24' },
  { id: '6qhAHrY6HcE', title: 'DYGI Fair Video', len: '1:04' },
  { id: 'zZxWpPwO_VY', title: 'North Community YMCA DYGI Event 2026', len: '1:31' },
  { id: 'LAVqcUdByxI', title: 'Phyllis Wheatley Event 2026', len: '1:23' },
];

const team = [
  { name: 'Hal Reynolds', role: 'Founder & CEO', full: '/team/hal-full.jpg', head: '/team/hal-head.jpg' },
  { name: 'Dan White', role: 'Co-Founder & Board of Advisors', full: '/team/dan-full.jpg', head: '/team/dan-head.jpg' },
  {
    name: 'Lauren Reynolds',
    role: 'Sr. VP Partnerships & Employer Services',
    full: '/team/lauren-full.jpg',
    head: '/team/lauren-head.jpg',
  },
  {
    name: 'Rayna Taylor',
    role: 'Director of Marketing & Digital Content Design',
    full: '/team/rayna-head-2.jpg',
    head: '/team/rayna-head.jpg',
  },
  { name: 'David Le', role: 'Events Director', full: '/team/david-full.jpg', head: '/team/david-head.jpg' },
  { name: 'Brandon Lutz', role: 'Operations Manager', full: '/team/brandon-full.jpg', head: '/team/brandon-head.jpg' },
  {
    name: 'Lenny Silbernagle',
    role: 'Deployment Manager',
    full: '/team/lenny-full.jpg',
    head: '/team/lenny-head.jpg',
  },
];

const places = [
  { name: 'Little Earth Boys & Girls Club', addr: '2495 18th Ave S, Minneapolis', tag: 'DYGI Academy' },
  { name: 'YWCA St. Paul', addr: '375 Selby Ave, St. Paul', tag: 'DYGI Hub · coming soon' },
  { name: 'Jerry Gamble Boys & Girls Club', addr: 'Address to confirm', tag: 'DYGI Academy' },
];

const partners = [
  { src: '/partners/jerry-gamble.svg', alt: 'Jerry Gamble Boys and Girls Club' },
  { src: '/partners/phillis-wheatley.svg', alt: 'Phillis Wheatley' },
  { src: '/partners/sanneh-foundation.svg', alt: 'Sanneh Foundation' },
  { src: '/partners/jk-movement.svg', alt: 'The JK Movement' },
];

const sponsorNames = [
  'Delta Dental',
  'Land O’Lakes',
  'Minneapolis Foundation',
  'Minnesota Twins',
  'Comcast',
  'NBA Foundation',
  'Greater Twin Cities United Way',
  'Mortenson',
];

const sponsorTracks = [
  { name: 'Player sponsorship', detail: 'Fund one player or a full pod.' },
  { name: 'Program partnership', detail: 'Underwrite a cohort at a partner site.' },
  { name: 'Event sponsorship', detail: 'Support a tournament or community day.' },
  { name: 'Community partnership', detail: 'Local business and in-kind support.' },
];

export default async function HomePage() {
  const { showMetrics, metrics } = await getHomeData();

  return (
    <>
      {/* HERO — real footage on the right, solid angled copy panel on the left */}
      <section className="relative flex min-h-[620px] items-end overflow-hidden text-on-dark lg:min-h-[760px]">
        <HeroMedia
          poster="/video/hero-reel-cut-poster.jpg"
          mp4="/video/hero-reel-cut.mp4"
          webm="/video/hero-reel-cut.webm"
        />

        {/* Mobile: legibility scrim only. Desktop: solid angled panel. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,16,15,0.55)_0%,rgba(18,16,15,0.9)_55%,rgba(18,16,15,0.96)_100%)] lg:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(26,23,21,0.98)_0%,rgba(18,16,15,0.95)_48%,rgba(18,16,15,0.55)_68%,rgba(18,16,15,0.05)_100%)] lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 right-[-6%] hidden h-[420px] w-[420px] rounded-full bg-accent/15 blur-[120px] lg:block"
        />

        <div className="relative mx-auto w-full max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 pb-16 lg:px-[clamp(20px,5vw,72px)] lg:pb-24">
          <div className="max-w-[640px] 2xl:max-w-[800px]">
            <p className="font-label text-[13px] normal-case tracking-[0.18em] text-accent lg:text-[15px]">
              Minnesota’s mobile gaming + tech lab
            </p>
            <h1 className="mt-4 font-display text-[56px] normal-case leading-[0.95] sm:text-[72px] lg:text-[clamp(52px,7.2vw,104px)] 2xl:text-[clamp(104px,6vw,128px)]">
              Same game.
              <br />
              <span className="text-accent">Brighter futures.</span>
            </h1>
            <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-on-dark/80 lg:text-xl 2xl:max-w-[660px] 2xl:text-[22px]">
              We turn gaming into real skills, certifications and careers — and bring the mobile
              lab to your school or event.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/dygi-drive"
                className="cut bg-[linear-gradient(135deg,#FB8500_0%,#FFA23A_100%)] px-7 py-4 font-label text-[15px] font-bold normal-case tracking-[0.06em] text-[#12100F] transition-[filter] hover:brightness-105"
              >
                Book the DYGI Drive
              </Link>
              <Link
                href="/get-involved#sponsor"
                className="cut border border-[#3A322B] bg-panel/80 px-7 py-4 font-label text-[15px] font-bold normal-case tracking-[0.06em] text-ink transition-colors hover:border-accent"
              >
                Sponsor a player
              </Link>
            </div>
            <p className="mt-5 font-label text-xs normal-case tracking-[0.08em] text-on-dark/55">
              Families can still{' '}
              <Link href="/programs" className="text-accent hover:text-accent-hover">
                find a program
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* THE DYGI ROAD — signature feature under the hero */}
      <section aria-label="Inside the DYGI Drive" className="relative overflow-hidden border-b border-line bg-[#12100F]">
        <div className="mx-auto grid max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] grid-cols-2 gap-6 px-5 pb-4 pt-8 sm:grid-cols-4 lg:px-[clamp(20px,5vw,72px)]">
          {driveFacts.map((fact) => (
            <div key={fact.label}>
              <p className="font-display text-3xl normal-case leading-none">{fact.value}</p>
              <p className="mt-1 text-sm text-muted">{fact.label}</p>
            </div>
          ))}
        </div>
        <DriveRoad />
      </section>

      {/* WHO IT'S FOR — 01 / 02 / 03 */}
      <section
        aria-label="Who DYGI is for"
        className="reveal mx-auto grid max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] border-b border-line bg-[radial-gradient(circle_at_15%_0%,#1A1715_0%,#12100F_45%)] px-5 py-14 sm:grid-cols-3 lg:px-[clamp(20px,5vw,72px)] lg:py-24"
      >
        {audiences.map((a, index) => (
          <Link
            key={a.n}
            href={a.href}
            className={`block py-6 ${
              index < audiences.length - 1 ? 'border-b border-line sm:border-b-0 sm:border-r' : ''
            } sm:px-8 ${index === 0 ? 'sm:pl-0' : ''} ${
              index === audiences.length - 1 ? 'sm:pr-0' : ''
            }`}
          >
            <span className="font-label text-[15px] normal-case tracking-[0.08em] text-accent-ink">
              {a.n} / {a.label}
            </span>
            <h2 className="mt-3 font-label text-3xl font-semibold normal-case leading-[0.95] lg:text-[40px]">
              {a.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink/70">{a.body}</p>
          </Link>
        ))}
      </section>

      {/* IMPACT — numbers render only when verified (FR-16) */}
      <section
        aria-label="Impact"
        className="reveal mx-auto flex max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] flex-wrap items-stretch gap-12 px-5 py-16 lg:px-[clamp(20px,5vw,72px)] lg:py-24"
      >
        <div className="min-w-0 flex-1 basis-[420px] border-t-2 border-accent">
          <div className="grid grid-cols-3">
            {(showMetrics && metrics.length > 0
              ? metrics.map((m) => ({ key: m._id, value: m.value, label: m.label }))
              : [
                  { key: 'youth', value: '[#]', label: 'youth in DYGI programs' },
                  { key: 'certs', value: '[#]', label: 'tech certifications earned' },
                  { key: 'sites', value: '[#]', label: 'partner sites' },
                ]
            ).map((m, index) => (
              <div
                key={m.key}
                className={`pt-7 ${index > 0 ? 'border-l border-line pl-5' : 'pr-5'}`}
              >
                <p className="bg-[linear-gradient(135deg,#FB8500_0%,#FFC078_100%)] bg-clip-text font-display text-5xl normal-case leading-none text-transparent lg:text-[72px]">
                  {m.value}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{m.label}</p>
              </div>
            ))}
          </div>
          {showMetrics ? null : (
            <p className="mt-6 font-label text-xs normal-case tracking-[0.08em] text-muted">
              Shown only once Hal verifies each number
            </p>
          )}
        </div>

        <figure className="cut min-w-0 flex-1 basis-[420px] border border-[#3A322B] bg-[linear-gradient(145deg,#1A1715_0%,#0E0C0B_100%)] p-9">
          <span
            aria-hidden="true"
            className="float-right font-display text-[120px] leading-[0.6] text-accent/35 normal-case"
          >
            ”
          </span>
          <blockquote className="font-sans text-2xl font-medium leading-relaxed lg:text-[30px]">
            A young person’s own words about what DYGI changed for them.
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-4">
            <span className="h-12 w-12 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>
              <span className="block font-semibold">First name, age</span>
              <span className="text-sm text-ink/70">DYGI Academy, site</span>
            </span>
          </figcaption>
        </figure>
      </section>

      {/* DYGI DRIVE — orange band with truck + interior */}
      <section id="drive" className="relative overflow-hidden bg-[linear-gradient(135deg,#FB8500_0%,#FFA23A_48%,#E07800_100%)] px-5 py-20 text-[#12100F] lg:px-[clamp(20px,5vw,72px)] lg:py-24">
        <div className="mx-auto flex max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] flex-wrap items-center gap-14">
          <div className="relative min-w-0 flex-1 basis-[520px]">
            <Image
              src="/photos/drive-racing.jpg"
              alt="A young person racing at a DYGI Drive event with a mentor beside them"
              width={2200}
              height={1467}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="cut block aspect-video w-full object-cover"
            />
            <Image
              src="/photos/drive-arcade.jpg"
              alt="Inside the DYGI Drive: an arcade cabinet and gaming stations"
              width={2200}
              height={1467}
              sizes="(max-width: 1024px) 38vw, 19vw"
              className="cut absolute -bottom-12 -right-4 hidden w-[38%] border-4 border-accent object-cover lg:block"
            />
          </div>
          <div className="min-w-0 flex-1 basis-[400px]">
            <p className="font-label text-[15px] font-bold normal-case tracking-[0.18em]">DYGI Drive</p>
            <h2 className="mt-3 font-label text-[44px] font-semibold normal-case leading-[0.95] lg:text-[clamp(48px,5vw,76px)]">
              The gaming lab that comes to you
            </h2>
            <p className="mt-5 max-w-[520px] text-lg leading-relaxed">
              A fully fitted esports bus for schools, community events and celebrations. Pick a
              date, choose a package, and we bring the experience to your door.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/dygi-drive"
                className="cut bg-[#12100F] px-7 py-4 font-label text-base font-bold normal-case tracking-[0.06em] text-accent"
              >
                Check available dates
              </Link>
              <Link
                href="/contact-dygi/business"
                className="cut border-2 border-[#12100F] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em]"
              >
                Bring it to your school
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WAVE DIVIDER */}
      <div aria-hidden="true" className="relative h-[72px] overflow-hidden bg-canvas">
        <svg
          className="absolute left-0 top-0 h-[72px] w-[200%] animate-wave"
          viewBox="0 0 2880 72"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H2880V24C2640 72 2400 72 2160 36S1680 0 1440 24 960 72 720 36 240 0 0 24Z"
            fill="#FB8500"
          />
        </svg>
      </div>

      {/* DYGI HUB — YWCA St. Paul + Velocity, drifting hexagons */}
      <section
        id="hub"
        className="reveal relative overflow-hidden bg-[radial-gradient(circle_at_85%_0%,#24201D_0%,#12100F_55%)] px-5 py-20 lg:px-[clamp(20px,5vw,72px)] lg:py-28"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute left-[4%] top-[12%] w-[140px] animate-drift opacity-50"
        >
          <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill="none" stroke="#FFA23A" strokeWidth="2" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute right-[6%] top-[6%] w-[90px] animate-drift opacity-45 [animation-delay:-3s]"
        >
          <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill="none" stroke="#FB8500" strokeWidth="2.5" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute bottom-[8%] right-[12%] w-[180px] animate-drift opacity-30 [animation-delay:-6s]"
        >
          <polygon points="50,4 92,27 92,73 50,96 8,73 8,27" fill="none" stroke="#FFA23A" strokeWidth="1.5" />
        </svg>

        <div className="relative mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[720px]">
              <p className="font-label text-[15px] normal-case tracking-[0.18em] text-accent-ink">
                DYGI Hub · YWCA St. Paul · with Velocity
              </p>
              <h2 className="mt-3 font-label text-[44px] font-semibold normal-case leading-[0.95] lg:text-[clamp(52px,6vw,88px)]">
                Step inside the new <span className="text-accent">Tech Hub</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/80">
                A place to discover a new passion, build new skills and reinvent your future, with
                Velocity’s wraparound support behind every step.
              </p>
            </div>
            <Link
              href="/dygi-hub"
              className="cut bg-accent px-7 py-4 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
            >
              RSVP for the opening
            </Link>
          </div>

          <div className="cut overflow-hidden border border-[#3A322B]">
            <YouTubeFacade
              id="7CHo5BF6988"
              title="YWCA Tour Walkthrough"
              meta="5:04 · Game room · Lounge · Pods · Simulation · Trades"
            />
          </div>
          <p className="mt-4 font-label text-xs normal-case tracking-[0.08em] text-muted">
            Thumbnail first; the video loads only when played, so the page stays fast
          </p>
        </div>
      </section>

      {/* WATCH DYGI — horizontal row of facades */}
      <section aria-label="Watch DYGI" className="reveal overflow-hidden bg-[linear-gradient(180deg,#1A1715_0%,#12100F_100%)] py-16 lg:py-20">
        <div className="mx-auto mb-7 flex max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] flex-wrap items-end justify-between gap-4 px-5 lg:px-[clamp(20px,5vw,72px)]">
          <h2 className="font-label text-3xl font-semibold normal-case leading-none lg:text-[42px]">
            Watch DYGI in action
          </h2>
          <a
            href={youtubeChannelUrl}
            target="_blank"
            rel="noreferrer"
            className="font-label text-[15px] text-accent-ink hover:text-accent-hover"
          >
            All videos on YouTube →
          </a>
        </div>
        <div className="flex gap-5 overflow-x-auto px-5 pb-4 lg:px-[clamp(20px,5vw,72px)]">
          {videos.map((video) => (
            <div key={video.id} className="w-[300px] shrink-0">
              <div className="cut overflow-hidden bg-panel">
                <YouTubeFacade id={video.id} title={video.title} meta={video.len} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM — hover/focus swaps full body → headshot */}
      <section className="reveal mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 py-20 lg:px-[clamp(20px,5vw,72px)] lg:py-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-label text-[44px] font-semibold normal-case leading-none lg:text-[60px]">
            Meet the team
          </h2>
          <p className="font-label text-sm normal-case tracking-[0.06em] text-muted">
            Hover a card: full body → headshot
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {team.map((person) => (
            <article
              key={person.name}
              className="group cut relative aspect-[3/4] overflow-hidden bg-[#1A1715]"
            >
              <Image
                src={person.full}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0"
              />
              <Image
                src={person.head}
                alt={`${person.name} — ${person.role}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover scale-105 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12100F] via-[#12100F]/70 to-transparent p-4 text-on-dark">
                <h3 className="font-label text-lg font-semibold normal-case leading-none lg:text-[22px]">
                  {person.name}
                </h3>
                <p className="mt-1 text-sm text-on-dark/75">{person.role}</p>
              </div>
            </article>
          ))}
        </div>
        <Link href="/dygi-team" className="mt-8 inline-block font-label text-[15px] text-accent-ink hover:text-accent-hover">
          Meet the whole team →
        </Link>
      </section>

      {/* LOCATIONS — cards + map panel */}
      <section className="reveal bg-panel px-5 py-20 lg:px-[clamp(20px,5vw,72px)] lg:py-28">
        <div className="mx-auto flex max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] flex-wrap gap-12">
          <div className="min-w-0 flex-1 basis-[360px]">
            <p className="font-label text-[15px] normal-case tracking-[0.18em] text-accent-ink">Locations</p>
            <h2 className="mt-3 font-label text-[44px] font-semibold normal-case leading-none lg:text-[60px]">
              Find DYGI near you
            </h2>
            <div className="mt-7 space-y-3">
              {places.map((place) => (
                <div
                  key={place.name}
                  className="cut flex items-center justify-between gap-4 border-l-4 border-accent bg-[#1A1715] px-5 py-4 text-on-dark"
                >
                  <div>
                    <p className="text-lg font-semibold">{place.name}</p>
                    <p className="mt-1 text-sm text-on-dark/70">{place.addr}</p>
                    <p className="mt-1 font-label text-xs normal-case tracking-[0.08em] text-accent-ink">
                      {place.tag}
                    </p>
                  </div>
                  <Link
                    href="/locations"
                    className="whitespace-nowrap font-label text-sm text-accent hover:text-accent-hover"
                  >
                    Directions →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="cut relative min-h-[460px] flex-[1.3] basis-[480px] bg-[#0E2C3D] bg-[linear-gradient(#2C2622_1px,transparent_1px),linear-gradient(90deg,#2C2622_1px,transparent_1px)] bg-[length:48px_48px]">
            <span
              aria-hidden="true"
              className="absolute left-[34%] top-[38%] h-[22px] w-[22px] rotate-[-45deg] rounded-[50%_50%_50%_0] border-[3px] border-[#12100F] bg-accent"
            />
            <span
              aria-hidden="true"
              className="absolute left-[46%] top-[56%] h-[22px] w-[22px] rotate-[-45deg] rounded-[50%_50%_50%_0] border-[3px] border-[#12100F] bg-accent"
            />
            <span
              aria-hidden="true"
              className="absolute left-[63%] top-[47%] h-[22px] w-[22px] rotate-[-45deg] rounded-[50%_50%_50%_0] border-[3px] border-[#12100F] bg-accent"
            />
            <p className="absolute bottom-4 left-5 font-label text-xs normal-case tracking-[0.08em] text-on-dark/70">
              Interactive map: pin and card highlight each other
            </p>
          </div>
        </div>
      </section>

      {/* PARTNER SITES */}
      <section
        aria-label="Partner sites"
        className="reveal mx-auto flex max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] flex-wrap items-center justify-between gap-10 px-5 py-14 lg:px-[clamp(20px,5vw,72px)]"
      >
        <p className="font-label text-sm normal-case tracking-[0.18em] text-muted">Partner sites</p>
        {partners.map((partner) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={partner.src}
            src={partner.src} loading="lazy" decoding="async"
            alt={partner.alt}
            className="h-14 w-auto max-w-[200px] object-contain opacity-90 lg:h-16"
          />
        ))}
      </section>

      {/* SPONSORS — cream band with marquee + tracks */}
      <section aria-label="Sponsors" className="reveal overflow-hidden bg-[linear-gradient(135deg,#F4F1EA_0%,#EFEADF_50%,#E8E3D8_100%)] py-20 text-[#12100F] lg:py-24">
        <div className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)]">
          <p className="font-label text-[15px] font-bold normal-case tracking-[0.18em] text-[#1A1715]">
            Our sponsors
          </p>
          <h2 className="mt-3 font-label text-[40px] font-semibold normal-case leading-none lg:text-[clamp(44px,5vw,72px)]">
            Powered by people who believe in them
          </h2>
        </div>

        <div className="my-12 overflow-hidden border-y border-[#D6D0C4] py-7">
          <div className="flex w-max animate-marquee gap-[72px] whitespace-nowrap font-label text-[26px] font-medium normal-case text-[#5E5146] lg:text-[32px]">
            {[...sponsorNames, ...sponsorNames].map((name, index) => (
              <span key={`${name}-${index}`} aria-hidden={index >= sponsorNames.length}>
                {name}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 lg:px-[clamp(20px,5vw,72px)]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sponsorTracks.map((track) => (
              <div
                key={track.name}
                className="cut border border-[#D6D0C4] bg-white p-6 text-[#12100F] transition-colors hover:border-[#FB8500] hover:bg-[#FFFBF4]"
              >
                <p className="font-label text-sm font-bold normal-case tracking-[0.1em]">
                  {track.name}
                </p>
                <p className="mt-2 text-sm text-[#5E5146]">{track.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/get-involved#sponsor"
              className="cut bg-[#12100F] px-7 py-4 font-label text-base font-bold normal-case tracking-[0.06em] text-accent"
            >
              Become a sponsor
            </Link>
            <span className="font-label text-xs normal-case tracking-[0.06em] text-[#5E6B72]">
              Packages are tailored — request the sponsor pack
            </span>
          </div>
        </div>
      </section>

      {/* LET'S TALK */}
      <section
        id="contact"
        className="reveal relative overflow-hidden border-t border-line bg-[radial-gradient(circle_at_85%_45%,#2A1608_0%,#12100F_42%)] px-5 py-20 lg:px-[clamp(20px,5vw,72px)] lg:py-24"
      >
        <div aria-hidden="true" className="absolute right-0 top-0 hidden h-full w-[42%] lg:block">
          <Image
            src="/photos/team-event.jpg"
            alt=""
            fill
            sizes="42vw"
            className="object-cover opacity-35"
          />
        </div>
        <div className="relative mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px]">
          <h2 className="font-display text-[56px] normal-case leading-[0.92] lg:text-[clamp(64px,8vw,120px)]">
            Let’s <span className="text-accent">talk.</span>
          </h2>
          <p className="mt-6 max-w-[520px] text-lg leading-relaxed text-ink/80">
            Tell us who you are and we’ll get you to the right person.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact-dygi/enroll"
              className="cut bg-accent px-7 py-4 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
            >
              I’m a parent or student
            </Link>
            <Link
              href="/contact-dygi/business"
              className="cut bg-cream px-7 py-4 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F]"
            >
              I’m an organisation
            </Link>
          </div>
          <p className="mt-8 text-lg">
            Or call our assistant any time:{' '}
            <a href="tel:+16512406366" className="font-label text-2xl font-bold text-accent-ink">
              651-240-6366
            </a>
          </p>
        </div>
      </section>

      {/* CHAT ASSISTANT — compact launcher, no content overlap */}
      <aside aria-label="Chat with DYGI" className="fixed bottom-24 right-5 z-30 hidden lg:bottom-7 lg:right-7 lg:block">
        <Link
          href="/contact-dygi"
          className="cut flex min-h-12 items-center gap-3 bg-cream px-5 py-3 text-[#12100F] shadow-card transition-colors hover:bg-white"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-label text-[13px] font-bold normal-case tracking-[0.08em]">
            Ask DYGI
          </span>
        </Link>
      </aside>




    </>
  );
}

