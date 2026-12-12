"use client";

import { useEffect, useEffectEvent, useState, type FocusEvent } from "react";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

type AutoplayOptions = {
  /** Time each item stays on screen. */
  intervalMs: number;
  /** False when there is nothing to cycle through (e.g. one item). */
  enabled: boolean;
  /** Change it (e.g. the active index) to restart the timer after manual navigation. */
  resetKey?: unknown;
};

/**
 * Calls onAdvance every intervalMs. Pauses while the pointer is over, or keyboard
 * focus is inside, the element the returned pauseProps are spread on (WCAG 2.2.2),
 * while the tab is hidden, and never runs for users who prefer reduced motion.
 */
export function useAutoplay(onAdvance: () => void, { intervalMs, enabled, resetKey }: AutoplayOptions) {
  const reducedMotion = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const advance = useEffectEvent(onAdvance);
  const playing = enabled && !reducedMotion && !hovered && !focused;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) advance();
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, intervalMs, resetKey]);

  const pauseProps = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    // Keyboard focus only: a mouse click on a control must not stop autoplay for good.
    onFocus: (event: FocusEvent<HTMLElement>) => {
      if (event.target.matches(":focus-visible")) setFocused(true);
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    },
  };

  return { playing, pauseProps };
}
