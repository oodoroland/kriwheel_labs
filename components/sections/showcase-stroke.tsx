"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Hand-drawn arrow from the project link towards the demo frame (decorative).
 * Position it absolutely inside the copy column; it takes no layout space.
 *
 * Draws once, after the frame's scroll reveal has finished (the panel is
 * mostly in view), then settles to 70% opacity. Server render, no JS and
 * reduced motion show it already drawn (motion.css: motion-stroke).
 */
export function ShowcaseStroke({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    // data-state: absent (drawn, static) → armed (hidden, waiting) → playing.
    // Set on the element directly: no re-render needed.
    // The panel holds both the copy and the frame: once 80% of it is visible,
    // the frame's reveal (complete at 70% of its entry) is done.
    const panel = svg?.closest("[data-showcase-panel]");
    if (!svg || !panel) return;
    svg.dataset.state = "armed";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        svg.dataset.state = "playing";
        observer.disconnect();
      },
      { threshold: 0.8 },
    );
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 176 72"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("motion-stroke pointer-events-none", className)}
    >
      {/* Asymmetrical curve: dips under the link, then lifts towards the frame. */}
      <path className="motion-stroke-line" pathLength={1} d="M2 46C38 74 112 66 166 12" />
      {/* Arrowhead along the curve's end tangent (45° up-right). */}
      <path className="motion-stroke-head" d="M162.8 22.5L166 12L155.5 15.2" />
    </svg>
  );
}
