'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/**
 * Hero media is poster-first.
 *
 * The video is only mounted on desktop when the visitor has not asked for
 * reduced motion, so phones never download the 330 KB loop and the poster
 * remains the LCP image. A pause control is exposed for the auto-playing loop.
 */
export function HeroMedia({
  poster,
  mp4,
  webm,
}: {
  poster: string;
  mp4: string;
  webm: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const update = () => setShowVideo(query.matches);

    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Mobile/tablet: full-bleed poster. The video never mounts below lg. */}
      <div
        className="absolute inset-0 lg:hidden"
        style={{ backgroundImage: `url(${poster})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <Image
          src={poster}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Desktop: media lives in the visible right panel, not behind the copy. */}
      <div
        className="absolute inset-y-0 right-0 hidden w-[34%] lg:block xl:w-[42%]"
        style={{ backgroundImage: `url(${poster})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <Image
          src={poster}
          alt=""
          fill
          priority
          sizes="(max-width: 1279px) 34vw, 42vw"
          className="object-cover"
        />

        {showVideo ? (
          <>
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={poster}
              tabIndex={-1}
              aria-hidden="true"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setShowVideo(false)}
            >
              {/* MP4 first for compatibility; both cuts are well under 400 KB. */}
              <source src={mp4} type="video/mp4" />
              <source src={webm} type="video/webm" />
            </video>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? 'Pause background video' : 'Play background video'}
              className="absolute bottom-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/65"
            >
              {playing ? (
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="2.5" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              )}
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
