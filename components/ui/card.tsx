import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type CardProps = ComponentProps<"div"> & {
  /** Raised cards float above busy backgrounds; flat is the default. */
  elevation?: "flat" | "raised";
};

/**
 * Bordered surface with responsive padding (spec §4: 20 / 24 / 32px).
 * Use sparingly: avoid nested cards and card walls (spec §7).
 */
export function Card({ elevation = "flat", className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "surface-light rounded-card border border-border bg-surface p-5 md:p-6 lg:p-8",
        elevation === "raised" ? "shadow-floating" : "shadow-subtle",
        className,
      )}
      {...props}
    />
  );
}
