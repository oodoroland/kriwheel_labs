import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BrowserFrameProps = {
  children: ReactNode;
  /** Shown in the address bar. Only a real, live address; omit otherwise. */
  address?: string;
  /** Pixel size of the media inside, so it fills the frame exactly. Defaults to 16:10. */
  media?: { width: number; height: number };
  className?: string;
};

/**
 * Minimal browser window around a screenshot or screen recording. The content
 * area takes the media's aspect ratio (16:10 if not given); media inside
 * should fill it.
 */
export function BrowserFrame({ children, address, media, className }: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "surface-light overflow-hidden rounded-card border border-border bg-surface shadow-floating",
        className,
      )}
    >
      <div className="flex h-9 items-center gap-3 border-b border-border bg-lavender px-4">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-orchid/50" />
          <span className="size-2.5 rounded-full bg-orchid/35" />
          <span className="size-2.5 rounded-full bg-orchid/20" />
        </span>
        {address && (
          <span className="mx-auto truncate rounded-full bg-surface px-4 py-0.5 text-small text-ink-muted">
            {address}
          </span>
        )}
      </div>
      <div
        className={cn("relative bg-midnight", !media && "aspect-16/10")}
        style={media && { aspectRatio: `${media.width} / ${media.height}` }}
      >
        {children}
      </div>
    </div>
  );
}
