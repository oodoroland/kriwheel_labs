import { cn } from "@/lib/cn";

/** Soft tinted shape behind an illustration (spec §8 signature curves, subtle on light surfaces). */
export function VisualBackdrop({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("absolute -z-10 rounded-hero bg-linear-to-br from-peach/45 to-orchid/20", className)}
    />
  );
}

/** Three short strokes radiating from a corner: marks a finished or highlighted moment. */
export function AccentMarks({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      className={cn("absolute w-10 text-oxblood", className)}
    >
      <path d="M4 14L7 3" />
      <path d="M14 19L25 8" />
      <path d="M20 29L33 25" />
    </svg>
  );
}

/** Placeholder text line in a wireframe or skeleton. */
export function SkeletonLine({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("block h-1.5 rounded-full bg-border", className)} />;
}
