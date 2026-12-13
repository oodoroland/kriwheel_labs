"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

type CountUpProps = {
  /** Final whole number. Rendered as-is on the server and under reduced motion. */
  value: number;
  durationMs?: number;
  className?: string;
  style?: CSSProperties;
};

/** Ease-out quart: fast start, gentle landing (close to --ease-enter). */
const easeOut = (t: number) => 1 - (1 - t) ** 4;

/**
 * Counts from 0 to `value` once, when at least 60% of it is on screen.
 * Writes to the DOM directly (no re-render per frame). Without JS or with
 * reduced motion the final value simply stays. Visual only: pair with an
 * sr-only copy of the value and mark the visible number aria-hidden.
 */
export function CountUp({ value, durationMs = 1200, className, style }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;

    let frame = 0;
    element.textContent = "0";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs);
          element.textContent = String(Math.round(easeOut(progress) * value));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = String(value);
    };
  }, [value, durationMs, reducedMotion]);

  return (
    <span ref={ref} className={className} style={style}>
      {value}
    </span>
  );
}
