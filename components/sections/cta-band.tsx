import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { NavLink } from "@/content/site";
import type { ImageAsset } from "@/content/types";
import { LogoMark } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { VerticalRule } from "@/components/ui/vertical-rule";
import { cn } from "@/lib/cn";

/** The backdrop is fully opaque from 25% of the wrapper's height (the panel's top quarter). */
const backdropStyle = { "--mask-fade-size": "25%" } as CSSProperties;

/** Solid until the backdrop is opaque, then fades out so the waves show through. */
const panelTint = "bg-linear-to-b from-30% to-transparent to-65%";

const surroundClasses = { midnight: "bg-midnight", canvas: "bg-canvas" } as const;

type CtaBandProps = {
  /** Lines of the heading, each on its own line from xl (side-by-side layout). */
  heading: readonly string[];
  /** Supporting line beside the heading. Without it the band is heading and button only (Contact). */
  text?: string;
  action: NavLink;
  /** The logo's two slanted strokes before the heading (Contact). */
  mark?: boolean;
  note?: string;
  /** Decorative. Light tone: warm backdrop around and through the panel. Plum tone: the panel's own background. */
  background?: ImageAsset;
  /** Background of the section above, which the band rises out of (light tone). */
  surround?: keyof typeof surroundClasses;
  /** light: translucent cream panel (default). plum: dark gradient panel, apricot button (case studies, About). */
  tone?: "light" | "plum";
};

/**
 * Closing invitation: a near full-width translucent panel over a warm wave backdrop
 * that rises out of the section above and glows beneath the panel into the footer.
 * The plum tone is a page-width dark panel instead, closing a page that ends on
 * canvas (case studies, About); surround doesn't apply to it.
 */
export function CtaBand({ background, surround = "midnight", tone = "light", ...content }: CtaBandProps) {
  if (tone === "plum") {
    return (
      <section className="bg-canvas pb-10 md:pb-14 lg:pb-16">
        <Container>
          <div className="surface-dark relative -mx-3 overflow-clip rounded-visual bg-gradient-plum px-5 py-10 shadow-floating sm:mx-0 sm:px-6 md:px-10 md:py-12 xl:px-12">
            {/*
              Glow along the bottom edge; the gradient shows until it loads. The image is very wide,
              so on phones it sits in a 16:9 strip at the bottom instead of covering the tall panel
              (which would blow it up several times). sizes = its rendered width, not the panel's.
            */}
            {background && (
              <div className="mask-fade-top absolute inset-x-0 bottom-0 aspect-video md:top-0 md:aspect-auto md:mask-none">
                <Image
                  src={background.src}
                  alt={background.alt}
                  fill
                  quality={90}
                  sizes="(min-width: 1280px) 1280px, (min-width: 768px) 1100px, 200vw"
                  className="object-cover object-right-bottom"
                />
              </div>
            )}
            <div className="relative">
              <BandContent {...content} isPlum />
            </div>
          </div>
        </Container>
      </section>
    );
  }
  return (
    <section className={cn("pt-10 md:pt-14 lg:pt-16", surroundClasses[surround])}>
      <div className="relative px-2 pb-10 md:px-4 md:pb-14 lg:pb-16">
        {/* One image behind everything: shows around the panel and through it. */}
        {background && (
          <Image
            src={background.src}
            alt={background.alt}
            fill
            sizes="100vw"
            style={backdropStyle}
            className="mask-fade-top object-cover object-left-bottom"
          />
        )}
        {/*
          Translucent panel. The backdrop fades in from the panel's top edge, so the panel's top
          is tinted cream (white + peach, matching the image) instead of showing the dark section.
          Lower down the tint is gone and the waves show through the light veil.
        */}
        <div className={cn("surface-light relative rounded-card from-white shadow-floating", panelTint)}>
          <span aria-hidden="true" className={cn("absolute inset-0 rounded-card from-peach/60", panelTint)} />
          <span aria-hidden="true" className="absolute inset-0 rounded-card bg-white/35" />
          <Container className="relative py-10 md:py-12 lg:py-14">
            <BandContent {...content} isPlum={false} />
          </Container>
        </div>
      </div>
    </section>
  );
}

type BandContentProps = Pick<CtaBandProps, "heading" | "text" | "action" | "note" | "mark"> & { isPlum: boolean };

/** Heading, divider, text and action: stacked, one row from xl. Without text, heading and action sit at either end from lg. */
function BandContent({ heading, text, action, note, mark, isPlum }: BandContentProps) {
  return (
    <div className={cn("flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-10", !text && "lg:flex-row lg:items-center")}>
      <div className={cn("flex items-start gap-3 md:gap-4", !text && "lg:flex-1")}>
        {/* In a heading-sized span so the mark scales with the heading. */}
        {mark && (
          <span className="shrink-0 text-h2 leading-none">
            <LogoMark />
          </span>
        )}
        <Heading level={2}>
          {heading.map((line) => (
            <span key={line} className="xl:block">
              {line}{" "}
            </span>
          ))}
        </Heading>
      </div>
      {text && (
        <>
          <VerticalRule tone={isPlum ? "inverse" : "strong"} className="hidden h-24 xl:block" />
          <Text className="xl:min-w-64 xl:flex-1">{text}</Text>
        </>
      )}
      <div className="flex flex-col items-start gap-3 xl:shrink-0 xl:items-center">
        <ButtonLink href={action.href} variant={isPlum ? "commercial" : "dark"} size="lg">
          {action.label}
          <ArrowUpRight aria-hidden="true" className="size-5" />
        </ButtonLink>
        {note && <Text size="small">{note}</Text>}
      </div>
    </div>
  );
}
