import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight, CirclePlay } from "lucide-react";
import type { NavLink } from "@/content/site";
import type { ImageAsset } from "@/content/types";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  /** Shown above the headline: an Eyebrow on the homepage, a Breadcrumb on inner pages. */
  kicker: ReactNode;
  headlineLines: readonly string[];
  /**
   * Set in italic apricot: the final line, unless headlineAfter follows it. Several
   * lines (e.g. "idea or", "project."): the first shares headlineLead's line, the rest
   * follow on their own; don't combine with headlineAfter.
   */
  headlineAccent: string | readonly string[];
  /** Plain words that open the accent's line (e.g. "software" before "back on track."). */
  headlineLead?: string;
  /** Words after the accent: the first continues the accent's line, the rest are lines of their own. */
  headlineAfter?: readonly string[];
  intro: string;
  /** Omit both actions to show `details` instead (e.g. Contact, whose form follows the hero). */
  primaryAction?: NavLink;
  /** Rendered with a play icon (leads to a walkthrough or proof). */
  secondaryAction?: NavLink;
  /** Shown under the intro in place of the buttons. */
  details?: ReactNode;
  /** Decorative backdrop; dark on the left so the copy stays readable. */
  background: ImageAsset;
  /** Transparent PNG of devices, grounded with a floor glow. Omit for a copy-only hero (e.g. Work). */
  visual?: ImageAsset;
  /**
   * Photo filling the hero's right side from xl, fading into the backdrop on its left
   * (About). Its artwork carries its own frame. Below xl only the backdrop shows.
   */
  photo?: ImageAsset;
  /**
   * home: largest headline, visual bleeds to the viewport edge.
   * service: compact (H2-size headline, capped visual) with a glowing orbit
   * behind the devices, per the service page mockup.
   */
  variant?: "home" | "service";
};

/**
 * Dark hero with copy left and a devices visual right (homepage and service
 * pages). Sits under the translucent header (negative top margin = header
 * height). Copy is visible immediately; the visual sits in the right column
 * from xl (1200px), below the copy on tablet and small laptops, and is hidden
 * on phones.
 */
export function PageHero({
  kicker,
  headlineLines,
  headlineAccent,
  headlineLead,
  headlineAfter = [],
  intro,
  primaryAction,
  secondaryAction,
  details,
  background,
  visual,
  photo,
  variant = "home",
}: PageHeroProps) {
  const isService = variant === "service";
  const [accentFirst, ...accentRest] = typeof headlineAccent === "string" ? [headlineAccent] : headlineAccent;
  return (
    <section className="surface-dark relative -mt-16 overflow-hidden bg-gradient-hero pt-16 lg:-mt-20 lg:pt-20">
      <Image
        src={background.src}
        alt={background.alt}
        fill
        preload
        sizes="100vw"
        className="object-cover object-right"
      />
      {/* Below xl the layout stacks and the bright curve sits behind the copy: darken it for contrast. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-midnight/90 via-midnight/75 to-midnight/30 xl:hidden"
      />
      {photo && (
        <div className="absolute inset-y-0 right-0 hidden w-7/12 xl:block">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            quality={90}
            // 1px below xl: hidden there, but the preload still fires.
            sizes="(min-width: 1200px) 58vw, 1px"
            className="mask-fade-left object-cover object-left"
          />
        </div>
      )}

      <Container
        className={cn(
          "relative grid items-center gap-10 pt-10 pb-12 lg:pb-14",
          visual && "xl:grid-cols-[46%_1fr] xl:gap-6",
        )}
      >
        <div>
          {kicker}
          <Heading level={1} size={isService ? "h2" : "h1"} className={cn("mt-4", !isService && "leading-none")}>
            {headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="block">
              {headlineLead && `${headlineLead} `}
              {/* Sharing a line: wrap before the accent, not inside it. */}
              <em className={cn("text-apricot", headlineLead && "whitespace-nowrap")}>{accentFirst}</em>
              {headlineAfter[0] && ` ${headlineAfter[0]}`}
            </span>
            {accentRest.map((line) => (
              <em key={line} className="block text-apricot">
                {line}
              </em>
            ))}
            {headlineAfter.slice(1).map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </Heading>
          <Text size={isService ? "body" : "body-lg"} className={cn("mt-6 leading-normal", isService ? "max-w-md" : "max-w-xl")}>
            {intro}
          </Text>
          {(primaryAction || secondaryAction) && (
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              {primaryAction && (
                <ButtonLink href={primaryAction.href} size="lg">
                  {primaryAction.label}
                  <ArrowUpRight aria-hidden="true" className="size-5" />
                </ButtonLink>
              )}
              {secondaryAction && (
                <ButtonLink href={secondaryAction.href} variant="secondaryOnDark" size="lg">
                  <CirclePlay aria-hidden="true" className="size-5" />
                  {secondaryAction.label}
                </ButtonLink>
              )}
            </div>
          )}
          {details && <div className="mt-8">{details}</div>}
        </div>

        {/*
          Hidden on phones: too small to read there, and the work is featured further down.
          Stacked (md–xl) it is capped and centred so tall visuals don't dominate;
          from xl it extends to the viewport's right edge so it fills the hero, like the mockup.
        */}
        {visual && (
          <div
            className={cn(
              "motion-settle relative hidden w-full max-w-2xl justify-self-center md:block",
              isService
                ? "xl:max-w-xl xl:justify-self-end"
                : "xl:w-auto xl:max-w-none xl:justify-self-auto xl:bleed-right",
            )}
          >
            {/* Home: the visual bleeds to the viewport edge, so keep the ring's lit right side on screen. */}
            <span
              aria-hidden="true"
              className={cn(
                "hero-orbit absolute",
                isService ? "-inset-x-16 -inset-y-10" : "-top-2 right-2 -bottom-10 -left-16 xl:-top-12",
              )}
            />
            {/* Lit floor + contact shadow: ground the devices instead of leaving them floating. */}
            <span aria-hidden="true" className="floor-glow absolute -inset-x-[12%] -bottom-14 h-36" />
            <span aria-hidden="true" className="contact-shadow absolute right-[1%] -bottom-6 left-[6%] h-14" />
            <Image
              src={visual.src}
              alt={visual.alt}
              width={visual.width}
              height={visual.height}
              preload
              quality={90}
              // Matches the rendered column width. 1px below md: the preload still
              // fires on phones, so make it fetch the smallest file.
              sizes={
                isService
                  ? "(min-width: 768px) 672px, 1px"
                  : "(min-width: 1200px) 54vw, (min-width: 768px) 672px, 1px"
              }
              className="relative h-auto w-full drop-shadow-device"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
