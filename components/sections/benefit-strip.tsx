import {
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  CodeXml,
  Layers,
  Shield,
  ShoppingCart,
  Smartphone,
  TrendingUp,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";

const benefitIcons = {
  cart: ShoppingCart,
  layers: Layers,
  mobile: Smartphone,
  growth: TrendingUp,
  chart: ChartNoAxesColumnIncreasing,
  customers: Users,
  speed: Zap,
  code: CodeXml,
  wrench: Wrench,
  team: Users,
  calendar: CalendarDays,
  shield: Shield,
} satisfies Record<string, LucideIcon>;

export type Benefit = {
  icon: keyof typeof benefitIcons;
  /** Label split at the mockup's line break; flows as one line on small screens. */
  label: readonly string[];
  /** Smaller supporting line under a short bold label (e.g. "3+ Years" / "building for businesses"). */
  detail?: string;
};

type BenefitStripProps = {
  /** Names the strip for screen readers (it has no visible heading). */
  label: string;
  benefits: readonly Benefit[];
};

/**
 * Short benefit points under a page hero: icon + two-line label, or a bold
 * label with a smaller detail line. One row
 * divided by vertical rules from xl (four columns are too narrow below it),
 * two columns from sm, stacked on phones.
 */
export function BenefitStrip({ label, benefits }: BenefitStripProps) {
  return (
    <section aria-label={label} className="border-b border-border bg-lavender">
      <Container>
        <ul className="grid gap-x-8 gap-y-5 py-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-0 xl:py-7">
          {benefits.map((benefit) => {
            const Icon = benefitIcons[benefit.icon];
            return (
              <li
                key={benefit.icon}
                className="flex items-center gap-4 xl:justify-center xl:border-border xl:first:justify-start xl:not-first:border-l xl:not-first:px-6"
              >
                <Icon aria-hidden="true" className="size-9 shrink-0 text-purple" strokeWidth={1.75} />
                <p className="text-body-lg leading-snug font-semibold text-ink xl:whitespace-nowrap">
                  {benefit.label.map((line) => (
                    <span key={line} className="sm:block">
                      {line}{" "}
                    </span>
                  ))}
                  {benefit.detail && (
                    <span className="block text-small font-normal text-ink-body">{benefit.detail}</span>
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
