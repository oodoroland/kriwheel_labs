import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { CountUp } from "@/components/ui/count-up";

export type Stat = {
  label: string;
  /** Whole number; counts up from 0 when the card comes into view. */
  value: number;
  prefix?: string;
  suffix?: string;
  period: string;
};

/** Bar heights for the decorative rising chart (illustrative, not data). */
const barHeights = ["h-1/5", "h-2/5", "h-3/5", "h-3/4", "h-full"];

type StatCardProps = Stat & { className?: string };

/** Small floating metric card with a decorative rising bar chart, laid over photos. The value counts up (CountUp). */
export function StatCard({ label, value, prefix = "", suffix = "", period, className }: StatCardProps) {
  // Reserve the final width (tabular digits are 1ch) so the card doesn't grow while counting.
  const countStyle: CSSProperties = { minWidth: `${String(value).length}ch` };
  return (
    <div
      className={cn(
        "surface-light flex items-end gap-6 rounded-card bg-surface/95 p-4 shadow-floating backdrop-blur-sm lg:p-5",
        className,
      )}
    >
      <div>
        <p className="text-small font-semibold text-ink">{label}</p>
        <p className="mt-2 text-h3 leading-none font-bold text-midnight tabular-nums">
          <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
          <span aria-hidden="true">
            {prefix}
            <CountUp value={value} className="inline-block text-right" style={countStyle} />
            {suffix}
          </span>
        </p>
        <p className="mt-1 text-small text-ink-body">{period}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <ArrowUpRight aria-hidden="true" className="size-5 text-apricot" />
        <div aria-hidden="true" className="flex h-14 items-end gap-1.5 lg:h-16">
          {barHeights.map((height) => (
            <span key={height} className={cn("w-3 rounded-t-sm bg-linear-to-t from-purple to-orchid", height)} />
          ))}
        </div>
      </div>
    </div>
  );
}
