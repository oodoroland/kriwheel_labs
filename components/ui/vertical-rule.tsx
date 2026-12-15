import { cn } from "@/lib/cn";

const toneClasses = {
  /** Light border colour, for white and lavender surfaces. */
  subtle: "bg-border",
  /** Dark line, for warm or image backgrounds where the border colour disappears. */
  strong: "bg-ink/50",
  /** Faint light line, for dark and plum surfaces. */
  inverse: "bg-white/20",
} as const;

type VerticalRuleProps = { tone?: keyof typeof toneClasses; className?: string };

/**
 * Decorative 1px vertical divider between items in a flex row. Its height is set
 * by the caller (e.g. "h-12"), not by the neighbouring content, so dividers in the
 * same row line up. Pass visibility on className, e.g. "hidden md:block".
 */
export function VerticalRule({ tone = "subtle", className }: VerticalRuleProps) {
  return <span aria-hidden="true" className={cn("w-px shrink-0 self-center", toneClasses[tone], className)} />;
}
