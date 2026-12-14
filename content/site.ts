import { routes } from "./routes";

export const site = {
  name: "Kriwheel Labs",
  tagline: "Software for growing businesses.",
  /** Production origin, no trailing slash: canonical URLs, sitemap, social previews, structured data. */
  url: "https://kriwheel.com",
  /** Fallback description (pages set their own) and the organization's description in structured data. */
  description:
    "Kriwheel Labs designs and builds websites, online stores, custom business software and apps that help businesses win customers and waste less time.",
  /** Open Graph locale: British English, matching the site's spelling. */
  locale: "en_GB",
} as const;

export type NavLink = { label: string; href: string };

/** Top-level links after the "What we do" menu (spec §10). */
export const primaryNav: NavLink[] = [
  { label: "Work", href: routes.work },
  { label: "About", href: routes.about },
  // Insights (routes.insights) returns here once the page is built.
];

export const headerActions = {
  bookCall: { label: "Book a Call", href: routes.bookCall },
  proposal: { label: "Get a Proposal", href: routes.proposal },
} as const;

/**
 * How to reach the company, shown on Contact. The email is decided (the mailbox must exist
 * and be checked daily). VERIFY before launch: the WhatsApp number is from the mockup
 * (it looks like a placeholder) and the UK office's city isn't known yet.
 */
export const contactDetails = {
  email: "hello@kriwheel.com",
  /** Prefilled subject for email links: one tap to start, and easy to spot in the inbox. */
  emailSubject: "Project enquiry",
  whatsapp: { display: "+234 901 234 5678", href: "https://wa.me/2349012345678" },
  locations: ["Lagos, Nigeria", "United Kingdom"],
  /** Applies to both offices. */
  workingModes: "Remote & on-site",
} as const;
