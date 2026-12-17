"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import EntryGate from "./EntryGate";
import MediaBackground from "./MediaBackground";
import MiniPlayer from "./MiniPlayer";
import ProfileCard from "./ProfileCard";
import { useAudioPlayer } from "./useAudioPlayer";
import { profileSite } from "./site";

function usePrefersReducedMotion(enabled: boolean) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!enabled || typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    if (mq.addEventListener) mq.addEventListener("change", update);
    else mq.addListener(update);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", update);
      else mq.removeListener(update);
    };
  }, [enabled]);

  return enabled ? reduced : false;
}

/**
 * Owner's profile-card home page, ported from the local pebo-codes-finish
 * source: entry gate, background video, profile card, social links, ambient
 * audio player and reduced-motion behaviour. The Journey section is replaced
 * by the "View portfolio" / "CV" links.
 */
export function HomeProfile() {
  const site = profileSite;
  const [entered, setEntered] = useState(false);
  // Gate lifecycle: 'open' -> 'leaving' -> 'closed' (unmounted).
  const [gatePhase, setGatePhase] = useState<"open" | "leaving" | "closed">("open");
  const [mediaActive, setMediaActive] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const prefersReducedMotion = usePrefersReducedMotion(site.media.reducedMotionRespect);
  const player = useAudioPlayer(audioRef, { defaultVolume: site.media.defaultVolume });

  const showMotionVideo = mediaActive && !prefersReducedMotion && !videoError;
  const audioConfigured = Boolean(site.media.audioSrc && site.media.audioOptional);

  // Keep the indicator matched to the real element state whenever the video
  // mounts: autoplay may be declined without any play/pause event firing.
  useEffect(() => {
    const v = videoRef.current;
    setVideoPlaying(Boolean(v && !v.paused));
  }, [showMotionVideo]);

  const closeGate = useCallback(() => setGatePhase("closed"), []);

  const handleEnter = useCallback(() => {
    if (entered) return;
    setEntered(true);
    setMediaActive(true);
    setVideoError(false);

    // Gate exit: instant under reduced motion, else let the animation run and
    // unmount on animationend (with a timeout fallback below).
    setGatePhase(prefersReducedMotion ? "closed" : "leaving");

    // Ambient audio is an enhancement started by this gesture. It is NOT tied
    // to motion preference — a reduced-motion user may still want sound.
    if (audioConfigured) {
      const audio = audioRef.current;
      if (audio) {
        audio.volume = site.media.defaultVolume ?? 0.5;
        player.play(); // ref exists now; failure is handled as "blocked", not fatal
      }
    }
  }, [entered, prefersReducedMotion, audioConfigured, player, site.media.defaultVolume]);

  // The player's play/pause button controls the BACKGROUND VIDEO (audio is
  // controlled only by the mute/volume controls).
  const handleToggleVideo = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }, []);

  // Fallback: if animationend never fires, force the gate closed.
  useEffect(() => {
    if (gatePhase !== "leaving") return undefined;
    const id = window.setTimeout(closeGate, 900);
    return () => window.clearTimeout(id);
  }, [gatePhase, closeGate]);

  return (
    <div className="pb-home">
      <MediaBackground
        ref={videoRef}
        sources={site.media.sources}
        poster={site.media.poster}
        reducedMotion={prefersReducedMotion}
        active={showMotionVideo}
        onError={() => setVideoError(true)}
        onPlay={() => setVideoPlaying(true)}
        onPause={() => setVideoPlaying(false)}
      />

      {/* Always mounted so the ref exists at the moment of the enter gesture. */}
      {audioConfigured ? <audio ref={audioRef} src={site.media.audioSrc} preload="none" loop /> : null}

      {gatePhase !== "closed" ? (
        <EntryGate
          onEnter={handleEnter}
          leaving={gatePhase === "leaving"}
          onExited={closeGate}
          site={site}
          audioConfigured={audioConfigured}
        />
      ) : null}

      <main
        id="main-content"
        className={`site-main ${entered ? "site-main--visible" : ""}`}
        inert={!entered}
      >
        <ProfileCard site={site} />

        <nav className="profile-actions" aria-label="Portfolio">
          <Link className="profile-action profile-action--primary" href="/visual-portfolio">
            View portfolio
          </Link>
          <Link className="profile-action profile-action--secondary" href="/cv">
            CV
          </Link>
        </nav>

        <footer className="site-footer">
          <p>
            © {new Date().getFullYear()} {site.identity.name}.
          </p>
        </footer>
      </main>

      {entered && (audioConfigured || showMotionVideo) ? (
        <MiniPlayer
          player={player}
          track={site.media.track}
          audioConfigured={audioConfigured}
          videoControllable={showMotionVideo}
          videoPlaying={videoPlaying}
          onToggleVideo={handleToggleVideo}
        />
      ) : null}
    </div>
  );
}
