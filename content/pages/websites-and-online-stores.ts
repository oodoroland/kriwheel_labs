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
  benefits: {
    label: "What you get",
    items: [
      { icon: "cart", label: ["Turn more", "visitors into sales"] },
      { icon: "layers", label: ["Manage orders", "and products easily"] },
      { icon: "mobile", label: ["Works perfectly", "on mobile"] },
      { icon: "growth", label: ["Built to grow", "with your business"] },
    ] as const,
  },
  result: {
    eyebrow: "The result",
    heading: ["A website that works for", "your business, not just online."],
    points: [
      "Showcase your products or services beautifully.",
      "Let customers place orders anytime, anywhere.",
      "Keep track of orders, stock and customers in one place.",
      "Support payments, delivery or in-store pickup.",
      "Simple for you to manage, even on your phone.",
    ],
    // PLACEHOLDER: crop from the mockup; replace with the original photo under a new filename.
    image: {
      src: "/images/store/result-shop-owner.webp",
      alt: "A shop owner smiling at an order on her phone, with parcels ready to ship",
      width: 880,
      height: 496,
    },
    // VERIFY: mockup figure. Use a real client result (and name the source) or remove before launch.
    stat: { label: "Online Orders", value: 42, prefix: "+", suffix: "%", period: "this month" },
  },
  showcase: {
    eyebrow: "Real example",
    /** Split at the mockup's line breaks (side-by-side layout only). */
    heading: ["Deski — from social media", "orders to a complete", "online shop."],
    // VERIFY (motion doc §E): Deski is described there as a working demonstration, not a client commission.
    text: "A hair business that now lets customers browse collections, watch product videos, choose variants, place orders and pay online — all in one place.",
    linkLabel: "Explore the Deski project",
    projectSlug: "deski",
    /**
     * Cropped to the store viewport from the supplied recording (deski-production-master.mp4), silent,
     * 1440px wide. WebM first (smaller), MP4 for Safari. Poster is the recording's first frame.
     */
    demo: {
      sources: [
        { src: "/videos/deski-demo.webm", type: "video/webm" },
        { src: "/videos/deski-demo.mp4", type: "video/mp4" },
      ],
      poster: "/videos/deski-demo-poster.webp",
      media: { width: 1440, height: 612 },
      label: "Screen recording of the Deski online store: browsing collections, viewing a product and adding it to the bag",
    },
  },
};
