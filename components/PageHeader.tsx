import type { ReactNode } from 'react';

/**
 * Interior page header — build-kit language: navy gradient panel, Tektur
 * eyebrow, Anton uppercase title, cream body, cut-corner CTAs.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-[linear-gradient(120deg,#0B2433_0%,#0B0B0C_70%)] text-on-dark">
      <div className="mx-auto max-w-[1296px] xl:max-w-[1440px] 2xl:max-w-[1728px] min-[2200px]:max-w-[2000px] px-5 pb-16 pt-20 lg:px-[clamp(20px,5vw,72px)] lg:pb-20 lg:pt-24">
        {eyebrow ? (
          <p className="font-label text-[15px] uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
        ) : null}
        <h1 className="mt-4 max-w-[820px] font-display text-[44px] uppercase leading-[0.95] lg:text-[clamp(52px,6vw,88px)] 2xl:max-w-[1000px] 2xl:text-[clamp(88px,5vw,112px)]">
          {title}
        </h1>
        {intro ? (
          <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-on-dark/80 2xl:max-w-[760px] 2xl:text-xl">{intro}</p>
        ) : null}
        {children ? <div className="mt-8 flex flex-wrap gap-4">{children}</div> : null}
      </div>
    </section>
  );
}

