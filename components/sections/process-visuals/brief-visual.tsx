import { FileText } from "lucide-react";
import { cn } from "@/lib/cn";
import { SkeletonLine, VisualBackdrop } from "./decor";

export type BriefVisualProps = {
  title: string;
  /** Kinds of starting point, shown as a toggle; `activeMode` is the selected one. */
  modes: readonly [string, string];
  activeMode: 0 | 1;
  fields: readonly string[];
  /** Two sticky notes: what the client wants out of the project. */
  notes: readonly [string, string];
};

/**
 * Step 01: a project brief that works for a new idea or an existing app, with the client's
 * goals pinned on sticky notes. In flow, so the notes only tuck under the brief's padding.
 */
export function BriefVisual({ title, modes, activeMode, fields, notes }: BriefVisualProps) {
  return (
    <div className="relative isolate flex w-full flex-col">
      <VisualBackdrop className="-inset-x-4 top-1/4 -bottom-6 -rotate-2" />

      <div className="ml-auto w-4/5 rotate-2 rounded-card border border-border bg-surface p-4 shadow-floating">
        <p className="flex items-center gap-2 text-small font-semibold text-ink">
          <FileText aria-hidden="true" className="size-4 shrink-0 text-oxblood" strokeWidth={1.75} />
          {title}
        </p>
        <div className="mt-3 flex rounded-full bg-lavender p-1">
          {modes.map((mode, index) => (
            <span
              key={mode}
              className={cn(
                "flex-1 rounded-full px-2 py-1 text-center text-eyebrow font-semibold tracking-normal whitespace-nowrap",
                index === activeMode ? "bg-purple text-white shadow-subtle" : "text-ink-body",
              )}
            >
              {mode}
            </span>
          ))}
        </div>
        <ul className="mt-3 flex flex-col gap-2.5 pb-4">
          {fields.map((field) => (
            <li key={field} className="flex items-center gap-3 text-eyebrow font-normal tracking-normal text-ink-body">
              <span className="w-20 shrink-0 whitespace-nowrap">{field}</span>
              <SkeletonLine className="flex-1" />
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 -mt-6 flex gap-3">
        <p className="w-2/5 -rotate-3 rounded-sm bg-peach px-3 py-4 font-display text-small font-semibold text-ink shadow-floating">
          {notes[0]}
        </p>
        <p className="mt-4 w-2/5 rotate-2 rounded-sm bg-orchid/40 px-3 py-4 font-display text-small font-semibold text-ink shadow-floating">
          {notes[1]}
        </p>
      </div>
    </div>
  );
}
