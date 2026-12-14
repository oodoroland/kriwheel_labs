import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type TextSize = "body-lg" | "body" | "small";
type TextTone = "default" | "muted" | "strong";

const sizeClasses: Record<TextSize, string> = {
  "body-lg": "text-body-lg",
  body: "text-body",
  small: "text-small",
};

// Colours come from surface variables so text adapts on dark sections.
const toneClasses: Record<TextTone, string> = {
  default: "text-(color:--body-color)",
  muted: "text-(color:--muted-color)",
  /** Heading colour: short copy that should read as dark as the mockup (e.g. inside soft panels). */
  strong: "text-(color:--heading-color)",
};

type TextProps = ComponentProps<"p"> & { size?: TextSize; tone?: TextTone };

export function Text({ size = "body", tone = "default", className, ...props }: TextProps) {
  return <p className={cn(sizeClasses[size], toneClasses[tone], className)} {...props} />;
}

type EyebrowTone = "default" | "accent" | "oxblood" | "purple";

// accent (apricot) is for dark surfaces only: it fails contrast on light ones.
// oxblood and purple are for light surfaces only (bolder, per the service and case study mockups).
const eyebrowToneClasses: Record<EyebrowTone, string> = {
  default: "text-(color:--heading-color)",
  accent: "text-apricot",
  oxblood: "font-bold text-oxblood",
  purple: "font-bold text-purple",
};

type EyebrowProps = ComponentProps<"p"> & { tone?: EyebrowTone };

/** Short label above a heading. Uppercase is visual only; write it in sentence case. */
export function Eyebrow({ tone = "default", className, ...props }: EyebrowProps) {
  return (
    <p
      className={cn("text-eyebrow uppercase", eyebrowToneClasses[tone], className)}
      {...props}
    />
  );
}
