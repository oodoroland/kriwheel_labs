import { routes } from "../routes";
import { getService } from "../services";
import { closingCta as homeClosingCta, hero as homeHero } from "../home";
import { getClient } from "../clients";

const service = getService("websites-and-online-stores");

/** Copy for /what-we-do/websites-and-online-stores, in section order. Text is from the mockup. */
export const websitesPage = {
  service,
  metadata: {
    title: "Website & Online Store Development",
    description:
      "Fast, modern websites and online stores that bring in customers, take orders and payments, and grow your sales online. Get a proposal for your project.",
  },
  hero: {
    breadcrumb: {
      trail: [{ label: "What we do", href: routes.servicesOverview }],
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
  process: {
    eyebrow: "Our process",
    heading: ["From your first idea to", "a website that works."],
    /** Underlined with a hand-drawn stroke. Must appear in the heading's last line. */
    headingAccent: "website that works",
    intro: "You don’t need a technical brief. We’ll work through the details together.",
    /** Illustrations are decorative (hidden from assistive tech): the step text carries the meaning. */
    steps: [
      {
        visual: {
          kind: "discovery",
          // PLACEHOLDER: home testimonial avatar; replace with a licensed photo or initials.
          clientAvatar: { src: "/images/home/testimonial-avatar.webp", alt: "", width: 90, height: 90 },
          clientMessage: "I want to sell my hair products online.",
          reply: "Great! Let’s talk about your products, customers and your goals.",
          checklistTitle: "Project discovery",
          checklist: ["Business goals", "Key features", "Customer needs", "Product information"],
        },
        title: "First, we listen.",
        text: "We get to know your business, your customers and what you want to achieve.",
      },
      {
        visual: { kind: "design", brand: "Deski" },
        title: "Your idea takes shape.",
        text: "We turn what we learn into a clear plan and a design that fits your business.",
      },
      {
        visual: {
          kind: "build",
          brand: "Deski",
          /** Product row from the Deski recording (frame at 13s). */
          products: { src: "/images/store/process-deski-styles.webp", alt: "", width: 840, height: 335 },
          // VERIFY: matches how projects are actually tested before launch.
          checks: ["Functionality test", "Order flow test", "Mobile & device test"],
        },
        title: "We make it work.",
        text: "We build the website and test the things your customers need to do, from browsing to placing an order.",
      },
      {
        visual: {
          kind: "launch",
          /** Deski home from the recording, cursor removed. */
          screenshot: { src: "/images/store/process-deski-home.webp", alt: "", width: 1080, height: 460 },
          badge: "Live & ready",
        },
        title: "Ready for your customers.",
        text: "We launch your website, help you get comfortable using it and agree on the support you need next.",
      },
    ] as const,
  },
  // VERIFY before launch (spec §12): quote is from the mockup; replace with Deski's own words, with permission.
  clientQuote: {
    label: "What our client says",
    quote:
      "The new website has really changed how we receive orders. Customers can now browse, choose what they want and place orders without waiting for a reply. It’s simple, clean and works perfectly on mobile.",
    client: "Deski Hairstyle",
    sector: "Hair & Beauty Business",
    logo: getClient("Deski").logo,
    // PLACEHOLDER: crop from the mockup; replace with a photo of the client, with permission, under a new filename.
    photo: { src: "/images/store/testimonial-client.webp", alt: "", width: 500, height: 284 },
  },
  closingCta: {
    ...homeClosingCta,
    heading: ["Ready to get your", "business online?"],
    text: "Let’s build a website or online store that brings in more customers and sales.",
  },
};
