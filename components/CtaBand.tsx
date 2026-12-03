import Link from 'next/link';

/**
 * Closing call-to-action band. One primary action, one secondary — the
 * "one primary action per screen" rule from spec/design.md §12.
 */
export function CtaBand({
  title,
  body,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  body: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <div className="rounded-xl border border-line bg-line/30 p-8">
        <h2 className="font-display text-2xl font-bold">{title}</h2>
        <p className="mt-2 max-w-2xl text-muted">{body}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-navy hover:bg-orange-dark hover:text-white"
          >
            {primaryLabel}
          </Link>
          {secondaryHref && secondaryLabel ? (
            <Link
              href={secondaryHref}
              className="rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-semibold hover:bg-line/60"
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
