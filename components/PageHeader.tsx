import type { ReactNode } from 'react';

/**
 * Page header — navy surface with white text (12:1) and an orange eyebrow
 * (4.9:1 on navy, AA). Used on every interior page for a consistent entry point.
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
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-wide text-orange">{eyebrow}</p>
        ) : null}
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {intro ? <p className="mt-4 max-w-2xl text-lg text-white/80">{intro}</p> : null}
        {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  );
}
