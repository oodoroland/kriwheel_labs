import { routes } from "./routes";
import type { ImageAsset } from "./types";

/** Search result and social preview text for the homepage. */
export const metadata = {
  title: "Websites, Business Software & App Development",
  description:
    "We design and build websites, online stores, custom business software and apps that win you customers and save your team time. Tell us what you need.",
};

export const hero = {
  eyebrow: "Software for growing businesses",
  headlineLines: ["Win more customers.", "Waste less time."],
  headlineAccent: "Build what’s next.",
  intro:
    "We build websites, apps and software around the real problems your business needs to solve — not just the technology.",
  primaryAction: { label: "Let’s talk", href: routes.bookCall },
  secondaryAction: { label: "See how we work", href: routes.about },
  /** Decorative curved-light backdrop; dark on the left so the copy stays readable. */
  background: {
    src: "/images/home/hero-background.png",
    alt: "",
    width: 1840,
    height: 855,
  } satisfies ImageAsset,
  /** Transparent PNG: Deski dashboard, storefront on laptop and phone. */
  visual: {
    src: "/images/home/hero-devices.png",
    alt: "Deski, an online store we built, shown on a laptop and phone alongside its order dashboard",
    width: 1671,
    height: 941,
  } satisfies ImageAsset,
};

export const trustedBy = { label: ["Trusted by", "growing businesses"] };

export const servicesIntro = {
  eyebrow: "What we do",
  heading: "How can we help your business grow?",
  // "Explore all solutions" (routes.whatWeDo) returns once the overview page is built; for now it would link to this section.
};

/** Card images keyed by service slug (placeholder crops from the mockup). */
export const serviceImages: Record<string, ImageAsset> = {
  "websites-and-online-stores": {
    src: "/images/home/service-websites.webp",
    alt: "A shop owner packing an order",
    width: 452,
    height: 156,
  },
  "business-software": {
    src: "/images/home/service-business-software.webp",
    alt: "A business owner managing orders on a laptop",
    width: 437,
    height: 156,
  },
  "app-and-software-development": {
    src: "/images/home/service-app-development.webp",
    alt: "A laptop showing code in a workspace",
    width: 443,
    height: 156,
  },
};

export const featuredWork = { eyebrow: "Featured work", projectSlug: "deski", linkLabel: "View case study" };

export const clientExperiences = {
  eyebrow: "Client experiences",
  /** Mockup line breaks. */
  heading: ["What it’s like to", "work with us."],
};

export const faqIntro = {
  label: "FAQ",
  /** Mockup line breaks. */
  heading: ["Frequently Asked", "Questions"],
  text: "Quick answers to the things business owners ask us most about working with Kriwheel Labs.",
  /** VERIFY (spec §12): keep only commitments we honour, e.g. "No hidden costs". */
  highlights: [
    { icon: "process", label: "Clear process" },
    { icon: "costs", label: "No hidden costs" },
    { icon: "support", label: "Real human support" },
  ],
} as const;

export const whyChooseUs = {
  eyebrow: "Why businesses choose us",
  heading: "More than",
  headingAccent: "development.",
  reasons: [
    {
      icon: "target",
      title: "Business-first thinking",
      text: "We focus on your goals, your customers and the results you expect.",
    },
    {
      icon: "layers",
      title: "Reliable delivery",
      text: "Clear communication, structured progress and software you can depend on.",
    },
    {
      icon: "users",
      title: "A partner that stays",
      text: "From the first release to what’s next, we’re here to support your growth.",
    },
  ],
} as const;

export const closingCta = {
  /** Mockup line breaks. */
  heading: ["Ready to solve a business", "challenge or start a new idea?"],
  text: "Tell us what you’re working on. We’ll explore the best way to make it happen.",
  action: { label: "Start a conversation", href: routes.contact },
  note: "Free initial conversation. No obligation.",
  /** Decorative: warm waves behind the panel. */
  background: { src: "/images/home/cta-background.png", alt: "", width: 2172, height: 724 },
};
