"use client";

import { forwardRef } from "react";

interface MediaBackgroundProps {
  sources?: { src: string; type: string }[];
  poster?: string;
  reducedMotion?: boolean;
  active?: boolean;
  onError?: () => void;
  onPlay?: () => void;
  onPause?: () => void;
}

/** Background video with a static poster fallback. Ported from pebo-codes-finish. */
const MediaBackground = forwardRef<HTMLVideoElement, MediaBackgroundProps>(function MediaBackground(
  { sources = [], poster, reducedMotion, active, onError, onPlay, onPause },
  ref,
) {
  if (reducedMotion || !active) {
    return (
      <div className="media-bg media-bg--static" aria-hidden="true">
        {poster ? (
          // eslint-disable-next-line @next/next/no-img-element -- tiny static poster, no optimisation needed
          <img className="media-bg__poster" src={poster} alt="" />
        ) : (
          <div className="media-bg__fallback" />
        )}
        <div className="media-bg__scrim" />
      </div>
    );
  }

  return (
    <div className="media-bg" aria-hidden="true">
      <video
        ref={ref}
        className="media-bg__video"
        poster={poster}
        preload="metadata"
        playsInline
        muted
        loop
        autoPlay
        onError={onError}
        onPlay={onPlay}
        onPause={onPause}
      >
        {sources.map((s) => (
          <source key={s.src} src={s.src} type={s.type} />
        ))}
      </video>
      <div className="media-bg__scrim" />
    </div>
  );
});

export default MediaBackground;
