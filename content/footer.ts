import { routes } from "./routes";
import { services } from "./services";
import type { NavLink } from "./site";

export const footer = {
  tagline: "Software engineering for businesses that want to move forward.",
  columns: [
    {
      heading: "What we do",
      links: [
        { label: "Sell online (websites & stores)", href: services[0].href },
        { label: "Business software", href: services[1].href },
        { label: "App & software development", href: services[2].href },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "Our work", href: routes.work },
        { label: "About us", href: routes.about },
        { label: "Contact", href: routes.contact },
      ],
    },
  ] satisfies { heading: string; links: NavLink[] }[],
  /** REPLACE with real profile URLs before launch. */
  social: [
    { network: "linkedin", label: "LinkedIn", href: "#" },
    { network: "github", label: "GitHub", href: "#" },
    { network: "instagram", label: "Instagram", href: "#" },
  ],
  /** The footer adds "Cookie settings" after these (reopens the analytics banner). */
  legal: [
    { label: "Privacy policy", href: routes.privacy },
    { label: "Terms & conditions", href: routes.terms },
  ] as NavLink[],
} as const;
