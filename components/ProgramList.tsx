import Link from 'next/link';
import type { ProgramItem } from '@/lib/sanity/content';

export function ProgramList({
  programs,
  emptyMessage,
}: {
  programs: ProgramItem[];
  emptyMessage: string;
}) {
  if (programs.length === 0) {
    return (
      <div className="rounded-xl border border-line p-8">
        <p className="text-muted">{emptyMessage}</p>
        <Link
          href="/contact-dygi/enroll"
          className="mt-4 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
        >
          Register interest
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {programs.map((program) => (
        <li key={program._id} className="flex flex-col rounded-xl border border-line p-6">
          <h3 className="font-display text-lg font-bold">{program.name}</h3>
          {program.summary ? <p className="mt-2 text-sm text-muted">{program.summary}</p> : null}
          <dl className="mt-3 space-y-1 text-sm text-muted">
            {program.ageRange ? (
              <div>
                <dt className="sr-only">Ages</dt>
                <dd>Ages {program.ageRange}</dd>
              </div>
            ) : null}
            {program.status === 'coming_soon' ? (
              <div>
                <dt className="sr-only">Status</dt>
                <dd className="font-semibold text-orange-dark">Coming soon</dd>
              </div>
            ) : null}
          </dl>
          <Link
            href="/contact-dygi/enroll"
            className="mt-auto pt-4 text-sm font-semibold text-orange-dark underline"
          >
            Register interest
          </Link>
        </li>
      ))}
    </ul>
  );
}
