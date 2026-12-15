import Image from "next/image";
import { Check, Rocket } from "lucide-react";
import type { ImageAsset } from "@/content/types";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { AccentMarks, VisualBackdrop } from "./decor";

export type LaunchVisualProps = {
  screenshot: ImageAsset;
  badge: string;
};

/** Step 04: the finished store, live. */
export function LaunchVisual({ screenshot, badge }: LaunchVisualProps) {
  return (
    <div className="relative isolate w-full pb-6">
      <VisualBackdrop className="-inset-x-5 -top-4 bottom-10 rotate-2" />
      <AccentMarks className="-top-9 -right-2 sm:-right-6" />

      <BrowserFrame media={screenshot}>
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          sizes="(min-width: 768px) 420px, 90vw"
          className="absolute inset-0 size-full object-cover"
        />
      </BrowserFrame>

      <p className="absolute right-0 bottom-0 flex items-center gap-3 rounded-full bg-surface py-1.5 pr-5 pl-1.5 font-semibold text-ink shadow-floating sm:-right-4">
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-oxblood text-white">
          <Rocket className="size-4" strokeWidth={2} />
        </span>
        <Check aria-hidden="true" className="-mr-1.5 size-4 text-success" strokeWidth={3} />
        {badge}
      </p>
    </div>
  );
}
