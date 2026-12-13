import Image from "next/image";
import { CircleCheck, Heart, Search, ShoppingBag, ShoppingCart } from "lucide-react";
import type { ImageAsset } from "@/content/types";
import { SkeletonLine, VisualBackdrop } from "./decor";

export type BuildVisualProps = {
  brand: string;
  products: ImageAsset;
  checks: readonly string[];
};

/** Widths of the fake code lines in the editor panel, per row. */
const codeLines = [
  ["w-1/4 bg-orchid", "w-1/3 bg-peach/70"],
  ["w-1/6 bg-apricot", "w-2/5 bg-orchid/70"],
  ["w-1/3 bg-peach/70", "w-1/5 bg-apricot/80"],
  ["w-1/5 bg-orchid/70", "w-1/3 bg-orchid"],
  ["w-2/5 bg-apricot/80"],
  ["w-1/4 bg-peach/70", "w-1/4 bg-orchid/70"],
] as const;

/** Step 03: code behind the working store, with the checks it has to pass. */
export function BuildVisual({ brand, products, checks }: BuildVisualProps) {
  return (
    <div className="relative isolate aspect-5/4 w-full">
      <VisualBackdrop className="-inset-x-4 top-1/6 -bottom-4 rotate-2" />

      {/* Editor */}
      <div aria-hidden="true" className="absolute top-0 left-0 flex h-1/2 w-2/3 flex-col gap-2.5 rounded-card bg-midnight p-4 shadow-floating">
        {codeLines.map((line, row) => (
          <span key={row} className="flex items-center gap-2">
            <span className="size-1 shrink-0 rounded-full bg-white/25" />
            {line.map((width) => (
              <span key={width} className={`h-1.5 rounded-full ${width}`} />
            ))}
          </span>
        ))}
      </div>

      {/* Store */}
      <div className="absolute top-1/6 right-0 w-4/5 rounded-card border border-border bg-surface p-3 shadow-floating sm:p-4">
        <div className="flex items-center justify-between">
          <span className="font-display text-small font-bold text-oxblood">{brand}</span>
          <span aria-hidden="true" className="flex gap-2.5 text-ink">
            <Search className="size-3.5" strokeWidth={2} />
            <Heart className="size-3.5" strokeWidth={2} />
            <ShoppingBag className="size-3.5" strokeWidth={2} />
          </span>
        </div>
        <Image
          src={products.src}
          alt={products.alt}
          width={products.width}
          height={products.height}
          sizes="(min-width: 768px) 320px, 80vw"
          className="mt-3 h-auto w-full rounded-sm"
        />
        <div className="mt-3 grid grid-cols-3 gap-3">
          <SkeletonLine className="w-4/5" />
          <SkeletonLine className="w-3/5" />
          <SkeletonLine className="w-4/5" />
        </div>
        <span
          aria-hidden="true"
          className="absolute top-1/2 -right-2 grid size-11 sm:-right-4 place-items-center rounded-full border-4 border-surface bg-oxblood text-white shadow-floating"
        >
          <ShoppingCart className="size-4" strokeWidth={2} />
        </span>
      </div>

      {/* Checks */}
      <ul className="absolute bottom-0 left-2 flex w-2/3 flex-col gap-2 rounded-card border border-border bg-surface p-3 shadow-floating">
        {checks.map((check) => (
          <li key={check} className="flex items-center gap-2 text-eyebrow font-normal tracking-normal text-ink">
            <CircleCheck aria-hidden="true" className="size-4 shrink-0 fill-success text-surface" strokeWidth={2} />
            <span className="flex-1">{check}</span>
            <CircleCheck aria-hidden="true" className="size-4 shrink-0 fill-success text-surface" strokeWidth={2} />
          </li>
        ))}
      </ul>
    </div>
  );
}
