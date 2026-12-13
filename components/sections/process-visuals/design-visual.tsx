import { Image as ImageIcon, MousePointer2 } from "lucide-react";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { AccentMarks, SkeletonLine, VisualBackdrop } from "./decor";

export type DesignVisualProps = { brand: string };

/** Step 02: the store as a wireframe, the moment the plan becomes a layout. */
export function DesignVisual({ brand }: DesignVisualProps) {
  return (
    <div className="relative isolate w-full">
      <VisualBackdrop className="-inset-x-5 -top-4 bottom-8 -rotate-3" />
      <AccentMarks className="-top-9 -right-2 sm:-right-6" />

      <BrowserFrame>
        <div className="absolute inset-0 flex flex-col gap-3 bg-surface p-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-display text-small font-bold text-oxblood">{brand}</span>
            <span aria-hidden="true" className="flex w-1/2 gap-2">
              <SkeletonLine className="flex-1" />
              <SkeletonLine className="flex-1" />
              <SkeletonLine className="flex-1" />
              <SkeletonLine className="flex-1" />
            </span>
          </div>

          <div className="relative grid flex-1 place-items-center rounded-sm bg-lavender">
            <ImageIcon aria-hidden="true" className="size-8 text-orchid" strokeWidth={1.25} />
            <MousePointer2
              aria-hidden="true"
              className="absolute right-6 bottom-4 size-5 fill-ink text-surface"
              strokeWidth={1.5}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((tile) => (
              <div key={tile} className="flex flex-col gap-1.5">
                <span className="grid aspect-16/9 place-items-center rounded-sm bg-lavender">
                  <ImageIcon aria-hidden="true" className="size-4 text-orchid" strokeWidth={1.5} />
                </span>
                <SkeletonLine className="w-3/4" />
              </div>
            ))}
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}
