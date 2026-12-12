import { routes } from "./routes";

export type Service = {
  slug: string;
  /** Plain-language name used in navigation and footer. */
  name: string;
  /** Benefit-led headline used on cards and teasers. */
  headline: string;
  summary: string;
  href: string;
};

/** The three services (spec §1). Single source for nav, footer, cards and service pages. */
export const services: Service[] = [
  {
    slug: "websites-and-online-stores",
    name: "Websites & online stores",
    headline: "Sell online and get more customers",
    summary:
      "Websites and online stores that make it easy for people to find, buy and pay for your products.",
    href: `${routes.whatWeDo}/websites-and-online-stores`,
  },
  {
    slug: "business-software",
    name: "Business software",
    headline: "Run your business more easily",
    summary:
      "Custom software that helps you manage orders, customers, stock and everyday operations in one place.",
    href: `${routes.whatWeDo}/business-software`,
  },
  {
    slug: "app-and-software-development",
    name: "App & software development",
    headline: "Build or improve your software",
    summary:
      "Bring a new idea to life, fix what’s not working or get experienced developers to move your project forward.",
    href: `${routes.whatWeDo}/app-and-software-development`,
  },
];

export function getService(slug: string): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}
