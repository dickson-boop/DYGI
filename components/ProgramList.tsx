import Link from 'next/link';
import type { ProgramItem } from '@/lib/sanity/content';

const typeLabel: Record<string, string> = {
  academy: 'Academy',
  bootcamp: 'Bootcamp',
  tech_hub: 'Tech Hub',
  drive: 'DYGI Drive',
};

export function ProgramList({
  programs,
  emptyMessage,
}: {
  programs: ProgramItem[];
  emptyMessage: string;
}) {
  if (programs.length === 0) {
    return (
      <div className="cut surface-card border border-line p-8">
        <p className="text-ink/75">{emptyMessage}</p>
        <Link
          href="/contact-dygi/enroll"
          className="cut mt-5 inline-block bg-accent px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-colors hover:bg-accent-hover"
        >
          Register interest
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {programs.map((program) => (
        <li key={program._id} className="cut surface-card flex flex-col border border-line p-6 transition-colors hover:border-accent/60">
          <p className="font-label text-xs normal-case tracking-[0.08em] text-accent-ink">
            {typeLabel[program.type ?? ''] ?? 'Program'}
          </p>
          <h3 className="mt-2 font-label text-2xl font-semibold normal-case leading-none">{program.name}</h3>
          {program.summary ? (
            <p className="mt-3 text-base leading-relaxed text-ink/75">{program.summary}</p>
          ) : null}
          <dl className="mt-3 space-y-1 text-sm text-ink/70">
            {program.ageRange ? (
              <div>
                <dt className="sr-only">Ages</dt>
                <dd>Ages {program.ageRange}</dd>
              </div>
            ) : null}
            {program.status === 'coming_soon' ? (
              <div>
                <dt className="sr-only">Status</dt>
                <dd className="font-label text-xs normal-case tracking-[0.08em] text-accent-ink">
                  Coming soon
                </dd>
              </div>
            ) : null}
          </dl>
          <Link
            href="/contact-dygi/enroll"
            className="mt-auto pt-5 font-label text-sm normal-case tracking-[0.06em] text-accent-ink hover:text-accent-hover"
          >
            Register interest →
          </Link>
        </li>
      ))}
    </ul>
  );
}

