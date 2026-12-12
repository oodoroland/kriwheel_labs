import { routes } from "./routes";

export const site = {
  name: "Kriwheel Labs",
  tagline: "Software for growing businesses.",
} as const;

export type NavLink = { label: string; href: string };

/** Top-level links after the "What we do" menu (spec §10). */
export const primaryNav: NavLink[] = [
  { label: "Work", href: routes.work },
  { label: "About", href: routes.about },
  { label: "Insights", href: routes.insights },
];

export const headerActions = {
  bookCall: { label: "Book a Call", href: routes.bookCall },
  proposal: { label: "Get a Proposal", href: routes.proposal },
} as const;
