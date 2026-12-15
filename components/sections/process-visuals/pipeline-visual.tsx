import { ChevronRight, CircleCheck, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { CodeEditor, SkeletonLine, VisualBackdrop } from "./decor";

export type PipelineVisualProps = {
  /** Release stages in order; "running" marks the one in progress. */
  stages: readonly { label: string; state: "done" | "running" }[];
};

/** Step 03: code on the left, the app taking shape on a phone, and the checks every change goes through. */
export function PipelineVisual({ stages }: PipelineVisualProps) {
  return (
    <div className="relative isolate aspect-5/4 w-full">
      <VisualBackdrop className="-inset-x-4 top-1/6 -bottom-4 rotate-2" />

      <CodeEditor className="absolute top-0 left-0 h-3/5 w-3/4" />

      {/* Phone preview: rests on the editor's lower-right corner, clear of the pipeline strip below. */}
      <div className="absolute top-1/12 right-0 flex aspect-9/16 w-1/3 rotate-3 flex-col gap-2 rounded-visual border-4 border-midnight bg-surface p-2.5 shadow-floating sm:right-2">
        <span className="mx-auto h-1 w-1/3 rounded-full bg-midnight/80" />
        <SkeletonLine className="mt-1 h-2 w-1/2 bg-purple/60" />
        <span className="block aspect-4/3 rounded-sm bg-linear-to-br from-peach/70 to-orchid/50" />
        <SkeletonLine />
        <SkeletonLine className="w-2/3" />
        <span className="mt-auto block h-4 rounded-sm bg-purple" />
      </div>

      {/* Pipeline */}
      <ol className="absolute bottom-0 left-0 flex items-center gap-1 rounded-full border border-border bg-surface py-2 pr-4 pl-3 shadow-floating">
        {stages.map((stage, index) => (
          <li key={stage.label} className="flex items-center gap-1 text-eyebrow font-semibold tracking-normal whitespace-nowrap text-ink">
            {index > 0 && <ChevronRight aria-hidden="true" className="size-3.5 text-ink-muted" strokeWidth={2} />}
            {stage.state === "done" ? (
              <CircleCheck aria-hidden="true" className="size-4 shrink-0 fill-success text-surface" strokeWidth={2} />
            ) : (
              <LoaderCircle aria-hidden="true" className="size-4 shrink-0 text-apricot" strokeWidth={2.5} />
            )}
            <span className={cn(stage.state === "running" && "text-ink-body")}>{stage.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
