import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/*
 * Drawn in the steps grid's own coordinates at its 1440px layout (1280 × 649) and stretched
 * to the grid (preserveAspectRatio="none"); between 1280 and 1920 the grid keeps nearly the
 * same proportions. Both strokes run only through the gaps between text and illustrations, and start and end
 * well behind an opaque card so small changes in row height stay hidden.
 * Draw ranges are fractions of the grid's scroll through the viewport (motion.css).
 */
const viewBox = { width: 1280, height: 649 };

const strokes = [
  // Step 01's checklist → ring → loops back left under row 1 → ring → into step 03's editor.
  { d: "M590 110C620 112 636 136 642 150C654 185 662 290 606 314C480 352 150 300 76 330C40 345 190 352 273 392C290 398 310 410 330 430", from: "15%", to: "38%" },
  // Step 03's store → ring → up over "04" → down into step 04's browser.
  { d: "M590 470C610 468 632 450 642 436C650 390 640 330 720 324C840 316 1000 328 1050 407C1065 430 1080 450 1100 470", from: "38%", to: "52%" },
];

/** Where each ring sits on the strokes, and when the drawn line reaches it. */
const rings = [
  { x: 642, y: 150, at: "18%" },
  { x: 76, y: 330, at: "33%" },
  { x: 642, y: 436, at: "39%" },
];

const percent = (value: number, total: number) => `${((value / total) * 100).toFixed(2)}%`;

/** The route through the four steps (xl 2×2 layout only). Decorative. */
export function ProcessPath({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      <svg
        viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        className="absolute inset-0 size-full text-orchid"
      >
        {strokes.map((stroke) => (
          <path
            key={stroke.d}
            d={stroke.d}
            pathLength={1}
            className="motion-path-draw"
            style={{ "--draw-from": stroke.from, "--draw-to": stroke.to } as CSSProperties}
          />
        ))}
      </svg>
      {rings.map((ring) => (
        <span
          key={`${ring.x}-${ring.y}`}
          className="motion-path-node absolute size-3.5 -translate-1/2 rounded-full border-2 border-oxblood bg-canvas"
          style={
            {
              left: percent(ring.x, viewBox.width),
              top: percent(ring.y, viewBox.height),
              "--draw-at": ring.at,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
