import { Check, X } from "lucide-react";
import { cn } from "@/lib/cn";

const kinds = {
  /** Benefit or solution point: purple tick. */
  check: { Icon: Check, className: "bg-purple" },
  /** Problem or pain point: red cross. */
  cross: { Icon: X, className: "bg-error" },
} as const;

type ListMarkProps = { kind: keyof typeof kinds; className?: string };

/**
 * Round marker at the start of a list item. Decorative: the item's text
 * carries the meaning, so it is hidden from assistive tech.
 */
export function ListMark({ kind, className }: ListMarkProps) {
  const { Icon, className: tone } = kinds[kind];
  return (
    <span aria-hidden="true" className={cn("grid size-6 shrink-0 place-items-center rounded-full", tone, className)}>
      <Icon className="size-3.5 text-white" strokeWidth={3} />
    </span>
  );
}
