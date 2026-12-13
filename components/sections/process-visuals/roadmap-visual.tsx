import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { AccentMarks, SkeletonLine, VisualBackdrop } from "./decor";

export type RoadmapVisualProps = {
  title: string;
  /** Board columns, first one highlighted as current. */
  columns: readonly { label: string; items: readonly string[] }[];
};

/** A phone screen as a wireframe: header bar, content block, two lines. */
function ScreenSketch() {
  return (
    <span className="flex w-10 flex-col gap-1 rounded-sm border border-border bg-surface p-1.5">
      <SkeletonLine className="h-1 w-1/2 bg-orchid/60" />
      <span className="block aspect-square rounded-sm bg-lavender" />
      <SkeletonLine className="h-1" />
      <SkeletonLine className="h-1 w-2/3" />
    </span>
  );
}

/**
 * Step 02: features sorted into a roadmap, with the screen flow sketched below it.
 * In flow, so the sketch only tucks under the board's bottom padding.
 */
export function RoadmapVisual({ title, columns }: RoadmapVisualProps) {
  return (
    <div className="relative isolate flex w-full flex-col">
      <VisualBackdrop className="-inset-x-5 -top-4 bottom-6 -rotate-3" />
      <AccentMarks className="-top-9 -right-2 sm:-right-6" />

      <div className="rounded-card border border-border bg-surface p-4 pb-8 shadow-floating">
        <div className="flex items-center justify-between">
          <span className="text-small font-semibold text-ink">{title}</span>
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-orchid/50" />
            <span className="size-2 rounded-full bg-orchid/50" />
            <span className="size-2 rounded-full bg-orchid/50" />
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {columns.map((column, index) => (
            <div
              key={column.label}
              className={cn("flex flex-col gap-1.5 rounded-sm p-2", index === 0 ? "bg-purple/10 ring-1 ring-purple/30" : "bg-lavender")}
            >
              <span className="text-eyebrow text-ink-muted">{column.label}</span>
              {column.items.map((item) => (
                <span
                  key={item}
                  className="rounded-sm bg-surface px-1.5 py-1 text-eyebrow font-normal tracking-normal text-ink shadow-subtle"
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 -mt-5 ml-4 flex w-fit -rotate-2 items-center gap-1.5 rounded-card border border-border bg-surface p-2 shadow-floating">
        <ScreenSketch />
        <ArrowRight aria-hidden="true" className="size-3 text-orchid" strokeWidth={2.5} />
        <ScreenSketch />
        <ArrowRight aria-hidden="true" className="size-3 text-orchid" strokeWidth={2.5} />
        <ScreenSketch />
      </div>
    </div>
  );
}
