import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";

export type SectionTone = "canvas" | "surface" | "soft" | "dark" | "plum";

const toneClasses: Record<SectionTone, string> = {
  canvas: "bg-canvas",
  surface: "bg-surface",
  soft: "bg-lavender",
  dark: "surface-dark bg-midnight",
  plum: "surface-dark bg-gradient-plum",
};

export type SectionSpacing = "default" | "compact" | "none";

const spacingClasses: Record<SectionSpacing, string> = {
  default: "py-14 md:py-20 lg:py-28",
  compact: "py-8 md:py-10 lg:py-12",
  none: "",
};

type SectionProps = ComponentProps<"section"> & {
  tone?: SectionTone;
  spacing?: SectionSpacing;
  width?: "page" | "reading";
  /** Render children without the Container (for full-bleed visuals). */
  bleed?: boolean;
};

/**
 * A page section with background tone and responsive vertical spacing
 * (spec §4: 56–72 / 72–96 / 96–128px). Dark tones re-theme text colours.
 */
export function Section({
  tone = "canvas",
  spacing = "default",
  width = "page",
  bleed = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn(spacingClasses[spacing], toneClasses[tone], className)} {...props}>
      {bleed ? children : <Container width={width}>{children}</Container>}
    </section>
  );
}
