import Link from "next/link";
import { useId } from "react";
import { routes } from "@/content/routes";
import { site } from "@/content/site";

/**
 * Mark + wordmark. The mark is an SVG approximation of the mockup;
 * replace with the final logo asset when supplied (spec §16).
 */
export function Logo() {
  return (
    <Link
      href={routes.home}
      aria-label={`${site.name} home`}
      className="inline-flex items-center gap-2.5 font-display text-h4 whitespace-nowrap text-(color:--heading-color) lg:text-h3"
    >
      <LogoMark />
      <span>
        <span className="font-semibold">Kriwheel</span> <span className="font-light">Labs</span>
      </span>
    </Link>
  );
}

/** The two slanted strokes on their own, sized to the surrounding font size (decorative). */
export function LogoMark() {
  const gradientId = useId();
  return (
    <svg aria-hidden="true" viewBox="0 0 40 24" className="h-[0.8em] w-auto">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-peach)" />
          <stop offset="100%" stopColor="var(--color-apricot)" />
        </linearGradient>
      </defs>
      <polygon points="12,0 22,0 10,24 0,24" fill={`url(#${gradientId})`} />
      <polygon points="29,0 39,0 27,24 17,24" fill={`url(#${gradientId})`} />
    </svg>
  );
}
