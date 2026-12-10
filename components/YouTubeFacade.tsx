'use client';

import { useState } from 'react';

/**
 * Click-to-load YouTube facade (build-kit requirement): the thumbnail shows
 * first, and the youtube-nocookie iframe loads only when the user presses play,
 * so the page stays fast and no third-party cookies load on render.
 */
export function YouTubeFacade({
  id,
  title,
  meta,
}: {
  id: string;
  title: string;
  meta?: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title}`}
      className="group relative block w-full overflow-hidden text-left"
    >
      <div className="aspect-video w-full bg-[radial-gradient(120%_90%_at_30%_20%,#3A322B_0%,#1A1715_55%,#0E0C0B_100%)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(#ffffff0d_1px,transparent_1px),linear-gradient(90deg,#ffffff0d_1px,transparent_1px)] bg-[length:64px_64px]"
        />
      </div>
      <span className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent animate-pulseRing">
        <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
          <path d="M8 5v14l11-7z" fill="#12100F" />
        </svg>
      </span>
      <span className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 bg-gradient-to-t from-[#0E0C0B] to-transparent p-5">
        <span className="font-label text-2xl font-semibold normal-case text-on-dark">{title}</span>
        {meta ? (
          <span className="font-label text-sm tracking-[0.06em] text-on-dark/70">{meta}</span>
        ) : null}
      </span>
    </button>
  );
}
