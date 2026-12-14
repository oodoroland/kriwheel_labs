import { CalendarDays, Zap, type LucideIcon } from "lucide-react";
import { VerticalRule } from "@/components/ui/vertical-rule";
import { cn } from "@/lib/cn";

/** Per the mockup the lightning bolt sits in a ring; the calendar stands alone, drawn larger. */
const pointIcons = {
  response: { Icon: Zap, ringed: true },
  calendar: { Icon: CalendarDays, ringed: false },
} satisfies Record<string, { Icon: LucideIcon; ringed: boolean }>;

type HeroPoint = {
  icon: keyof typeof pointIcons;
  title: string;
  detail: string;
};

/**
 * What to expect from getting in touch, under the Contact hero's intro (it has
 * no buttons: the form follows). Side by side with a rule from sm, stacked on phones.
 */
export function HeroPoints({ points }: { points: readonly HeroPoint[] }) {
  return (
    <ul className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
      {points.map((point, index) => {
        const { Icon, ringed } = pointIcons[point.icon];
        return (
          <li key={point.title} className="flex items-center gap-6">
            {index > 0 && <VerticalRule tone="inverse" className="hidden h-12 sm:block" />}
            <div className="flex items-center gap-3">
              <span className={cn("grid size-9 shrink-0 place-items-center", ringed && "rounded-full border border-apricot")}>
                <Icon aria-hidden="true" className={cn("text-apricot", ringed ? "size-5" : "size-8")} strokeWidth={1.75} />
              </span>
              <p className="text-small leading-snug">
                <span className="block font-semibold text-white">{point.title}</span>
                <span className="block text-(color:--body-color)">{point.detail}</span>
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
