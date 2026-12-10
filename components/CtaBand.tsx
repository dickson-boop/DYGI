import Link from 'next/link';

/**
 * Closing CTA band — warm panel surface, Manrope heading, rounded buttons.
 * One primary action, one optional secondary.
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
      <div className="cut border border-[#3A322B] bg-[linear-gradient(135deg,#1A1715_0%,#0E0C0B_100%)] p-8 2xl:p-10">
        <h2 className="font-label text-2xl font-semibold normal-case leading-none lg:text-3xl">{title}</h2>
        <p className="mt-3 max-w-2xl text-ink/75">{body}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="cut bg-[linear-gradient(135deg,#FB8500_0%,#FFA23A_100%)] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-[#12100F] transition-[filter] hover:brightness-105"
          >
            {primaryLabel}
          </Link>
          {secondaryHref && secondaryLabel ? (
            <Link
              href={secondaryHref}
              className="cut border border-[#3A322B] px-6 py-3.5 font-label text-base font-bold normal-case tracking-[0.06em] text-ink transition-colors hover:border-accent"
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

