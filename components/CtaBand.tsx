import Link from 'next/link';

/**
 * Closing CTA band — build-kit language: panel surface, Anton heading,
 * cut-corner buttons. One primary action, one optional secondary.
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
    <section className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 pb-20 lg:px-[clamp(20px,5vw,72px)]">
      <div className="cut bg-panel p-8 2xl:p-10">
        <h2 className="font-display text-3xl uppercase leading-none 2xl:text-4xl">{title}</h2>
        <p className="mt-3 max-w-2xl text-ink/75">{body}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="cut bg-accent px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-[#0B0B0C] transition-colors hover:bg-accent-hover"
          >
            {primaryLabel}
          </Link>
          {secondaryHref && secondaryLabel ? (
            <Link
              href={secondaryHref}
              className="cut border border-[#2C5A73] px-6 py-3.5 font-label text-base font-bold uppercase tracking-[0.06em] text-ink transition-colors hover:border-accent"
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

