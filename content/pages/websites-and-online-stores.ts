import { routes } from "../routes";
import { getService } from "../services";
import { hero as homeHero } from "../home";

const service = getService("websites-and-online-stores");

/** Copy for /what-we-do/websites-and-online-stores, in section order. Text is from the mockup. */
export const websitesPage = {
  service,
  metadata: {
    title: "Websites & Online Stores",
    description:
      "Modern websites and online stores that help you attract more customers, take orders seamlessly and grow your business online.",
  },
  hero: {
    breadcrumb: {
      trail: [{ label: "What we do", href: routes.whatWeDo }],
      current: "Websites & Online Stores",
    },
    headlineLines: ["Make it easier for", "customers to find you,", "buy from you and"],
    headlineAccent: "come back.",
    intro:
      "We build modern websites and online stores that help you attract more customers, take orders seamlessly and grow your business online.",
    primaryAction: { label: "Get a Website or Online Store", href: routes.proposal },
    // VERIFY: should point at a walkthrough video or the Deski case study once it exists.
    secondaryAction: { label: "See it in action", href: routes.work },
    background: homeHero.background,
    /** Transparent WebP: BigMax storefront home, category and product pages. */
    visual: {
      src: "/images/store/bigmax.webp",
      alt: "BigMax, an online phone and accessories store, shown across its home, category and product pages",
      width: 1402,
      height: 1122,
    },
  },
};
