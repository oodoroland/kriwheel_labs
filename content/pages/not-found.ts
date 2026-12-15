import { routes } from "../routes";

/** Copy for the 404 page (app/not-found.tsx). Text is from the mockup. */
export const notFoundPage = {
  metadata: {
    title: "Page Not Found",
    description: "The page you’re looking for may have moved or no longer exists.",
  },
  eyebrow: "404 — Page Not Found",
  title: "Looks like we’ve taken a wrong turn.",
  intro: "The page you’re looking for may have moved or no longer exists. Let’s get you back on track.",
  primaryAction: { label: "Back to Homepage", href: routes.home },
  secondaryAction: { label: "Explore Our Work", href: routes.work },
} as const;
