"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Testimonial } from "@/content/testimonials";
import { Avatar } from "@/components/ui/avatar";
import { VerticalRule } from "@/components/ui/vertical-rule";
import { useAutoplay } from "@/lib/hooks/use-autoplay";
import { cn } from "@/lib/cn";

const controlClasses =
  "flex size-11 items-center justify-center rounded-full bg-lavender text-ink transition-colors duration-200 " +
  "hover:bg-border disabled:cursor-not-allowed disabled:opacity-50";

/** Every item sits in the same grid cell, so the column keeps the tallest one's height. */
const stackedClasses = "motion-swap col-start-1 row-start-1 self-center";

/** Time each testimonial stays on screen. */
const AUTOPLAY_MS = 5000;

type TestimonialCarouselProps = {
  testimonials: Testimonial[];
  /** Leading content of the row (the section heading). */
  children: ReactNode;
};

/** Shared by both dividers in the row so they are always the same height. */
const ruleClasses = "hidden h-32 xl:block";

/**
 * Row of heading | quote | author + prev/next controls (stacked below xl). Rotates on its
 * own with a crossfade; hovering or keyboard focus pauses it. Controls are disabled when
 * there is one testimonial.
 */
export function TestimonialCarousel({ testimonials, children }: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const canCycle = count > 1;
  const go = (step: number) => setIndex((value) => (value + step + count) % count);
  const { playing, pauseProps } = useAutoplay(() => go(1), { intervalMs: AUTOPLAY_MS, enabled: canCycle, resetKey: index });

  return (
    <div className="flex flex-col gap-8 xl:flex-row xl:items-center" {...pauseProps}>
      {children}
      <VerticalRule className={ruleClasses} />
      {/* Announce changes only when the user switched; silent while rotating on its own. */}
      <figure aria-live={playing ? "off" : "polite"} className="grid min-w-0 xl:flex-1">
        {testimonials.map((t, i) => (
          <div
            key={`${t.name}-${i}`}
            aria-hidden={i !== index || undefined}
            data-active={i === index}
            className={cn(stackedClasses, "flex gap-3")}
          >
            <span aria-hidden="true" className="font-serif text-display leading-none text-apricot">
              &ldquo;
            </span>
            <blockquote className="font-serif text-body-lg leading-snug text-ink italic">&ldquo;{t.quote}&rdquo;</blockquote>
          </div>
        ))}
      </figure>

      <VerticalRule className={ruleClasses} />

      {/* Content width on xl: only the quote column grows. Wraps the controls below the person on the narrowest phones. */}
      <div className="flex flex-wrap items-center justify-between gap-6 xl:shrink-0 xl:flex-nowrap">
        <div className="grid">
          {testimonials.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              aria-hidden={i !== index || undefined}
              data-active={i === index}
              className={cn(stackedClasses, "flex items-center gap-4")}
            >
              <Avatar name={t.name} image={t.avatar} size="xl" />
              <div>
                <p className="font-semibold text-ink">{t.name}</p>
                <p className="text-small text-ink-body">{t.role}</p>
                <p className="mt-1 flex gap-0.5 text-apricot">
                  <span className="sr-only">Rated {t.rating} out of 5</span>
                  {Array.from({ length: t.rating }, (_, s) => (
                    <Star key={s} aria-hidden="true" className="size-5 fill-current" />
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex shrink-0 gap-2">
          <button type="button" aria-label="Previous testimonial" disabled={!canCycle} onClick={() => go(-1)} className={controlClasses}>
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button type="button" aria-label="Next testimonial" disabled={!canCycle} onClick={() => go(1)} className={controlClasses}>
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
