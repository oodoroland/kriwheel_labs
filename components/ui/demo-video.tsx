"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

/** media: a smaller file for small screens, e.g. "(max-width: 767px)"; the browser takes the first match. */
export type VideoSource = { src: string; type: string; media?: string };

type DemoVideoProps = {
  /** Smallest/most efficient first, e.g. webm then mp4. */
  sources: readonly VideoSource[];
  /** First frame as an image: shown before playback and under reduced motion. */
  poster?: string;
  /** What the video shows, for screen readers. */
  label: string;
};

/**
 * Silent looping product demo. Plays only while on screen (paused offscreen,
 * motion doc §7), never autoplays under reduced motion, and has a visible
 * pause/play button (WCAG 2.2.2). Loads nothing until it first plays.
 */
export function DemoVideo({ sources, poster, label }: DemoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [playing, setPlaying] = useState(false);
  // Set when the visitor pauses: scrolling back must not override their choice.
  const [pausedByUser, setPausedByUser] = useState(false);

  const onVisibilityChange = useEffectEvent((visible: boolean) => {
    const video = videoRef.current;
    if (!video) return;
    if (!visible) video.pause();
    else if (!reducedMotion && !pausedByUser) video.play().catch(() => {});
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => onVisibilityChange(entry?.isIntersecting ?? false),
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setPausedByUser(false);
      video.play().catch(() => {});
    } else {
      setPausedByUser(true);
      video.pause();
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        aria-label={label}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      >
        {sources.map((source) => (
          <source key={source.src} src={source.src} type={source.type} media={source.media} />
        ))}
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause demo video" : "Play demo video"}
        className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-midnight/70 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-midnight/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apricot"
      >
        {playing ? (
          <Pause aria-hidden="true" className="size-5" fill="currentColor" />
        ) : (
          <Play aria-hidden="true" className="ml-0.5 size-5" fill="currentColor" />
        )}
      </button>
    </>
  );
}
