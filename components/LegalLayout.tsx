import type { ReactNode } from 'react';

export function LegalLayout({
  title,
  updated = '3 December 2026',
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <p className="font-label text-xs normal-case tracking-[0.08em] text-muted">Legal</p>
      <h1 className="mt-2 font-display text-4xl normal-case">{title}</h1>
      <p className="mt-2 text-sm text-muted">
        Last updated {updated} · Draft pending legal review
      </p>
      <div className="mt-8 space-y-6 leading-relaxed text-muted [&_h2]:font-label [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink [&_h2]:normal-case [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </article>
  );
}
