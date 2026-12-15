import {
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  CirclePlay,
  Layers,
  LockKeyhole,
  Package,
  ShoppingCart,
  SlidersHorizontal,
  Target,
  type LucideIcon,
} from "lucide-react";
import type { CaseStudyIcon } from "@/content/case-studies/types";

/** Glyph for each icon name case study content may use. */
export const caseStudyIcons = {
  cart: ShoppingCart,
  target: Target,
  layers: Layers,
  calendar: CalendarDays,
  sliders: SlidersHorizontal,
  box: Package,
  chart: ChartNoAxesColumnIncreasing,
  play: CirclePlay,
  lock: LockKeyhole,
} satisfies Record<CaseStudyIcon, LucideIcon>;
