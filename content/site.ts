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

/**
 * How to reach the company, shown on Contact. VERIFY all before launch: the email
 * and WhatsApp number are from the mockup (the number looks like a placeholder),
 * and the UK office's city isn't known yet.
 */
export const contactDetails = {
  email: "hello@kriwheel.com",
  whatsapp: { display: "+234 901 234 5678", href: "https://wa.me/2349012345678" },
  locations: ["Lagos, Nigeria", "United Kingdom"],
  /** Applies to both offices. */
  workingModes: "Remote & on-site",
} as const;
