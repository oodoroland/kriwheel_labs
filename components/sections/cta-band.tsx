import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { NavLink } from "@/content/site";
import type { ImageAsset } from "@/content/types";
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
  text: string;
  action: NavLink;
  note?: string;
  /** Decorative warm backdrop: shows around and through the panel. */
  background?: ImageAsset;
  /** Background of the section above, which the band rises out of. */
  surround?: keyof typeof surroundClasses;
};

/**
 * Closing invitation: a near full-width translucent panel over a warm wave backdrop
 * that rises out of the section above and glows beneath the panel into the footer.
 */
export function CtaBand({ heading, text, action, note, background, surround = "midnight" }: CtaBandProps) {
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
          <Container className="relative flex flex-col gap-6 py-10 md:py-12 lg:py-14 xl:flex-row xl:items-center xl:gap-10">
            <Heading level={2}>
              {heading.map((line) => (
                <span key={line} className="xl:block">
                  {line}{" "}
                </span>
              ))}
            </Heading>
            <VerticalRule tone="strong" className="hidden h-24 xl:block" />
            <Text className="xl:min-w-64 xl:flex-1">{text}</Text>
            <div className="flex flex-col items-start gap-3 xl:shrink-0 xl:items-center">
              <ButtonLink href={action.href} variant="dark" size="lg">
                {action.label}
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </ButtonLink>
              {note && <Text size="small">{note}</Text>}
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
