import { routes } from "../routes";
import { hero as homeHero } from "../home";
import { caseStudyClosingCta } from "../case-studies";

/** Copy for /about, in section order. Text is from the mockup. */
export const aboutPage = {
  metadata: {
    title: "About Us",
    description:
      "A small, focused team that builds practical technology for real businesses: reliable, well-built software that simplifies operations and helps businesses grow.",
  },
  hero: {
    eyebrow: "About Us",
    headlineLines: ["A small, focused team", "that builds practical", "technology for"],
    headlineAccent: "real businesses.",
    intro:
      "We help businesses simplify operations, serve their customers better and grow with reliable, well-built software.",
    primaryAction: { label: "Work With Us", href: routes.proposal },
    secondaryAction: { label: "Meet the Team", href: `${routes.about}#team` },
    background: homeHero.background,
    /** PLACEHOLDER: crop of the mockup (photo in a glowing lens). Replace with the original artwork under a new filename. */
    photo: {
      src: "/images/about/hero-photo.webp",
      alt: "A member of the team thinking at a laptop in a bright, busy office",
      width: 1208,
      height: 708,
    },
  },
  highlights: {
    label: "Kriwheel Labs at a glance",
    items: [
      { icon: "calendar", label: ["3+ Years"], detail: "building for businesses" },
      { icon: "layers", label: ["10+"], detail: "projects delivered" },
      { icon: "team", label: ["People-first"], detail: "and business-focused" },
      { icon: "shield", label: ["Reliable,"], detail: "secure and scalable" },
    ] as const,
  },
  story: {
    eyebrow: "Our story",
    heading: "Why we do what we do.",
    paragraphs: [
      "Kriwheel Labs was born from a simple observation — many businesses have great products and services, but they’re often held back by manual processes, scattered tools and technology that doesn’t fit how they actually work.",
      "So we set out to build practical, reliable and easy-to-use software that solves real problems and helps businesses run better, serve customers well and grow sustainably.",
    ],
    /** PLACEHOLDER: crop of the mockup. Replace with the original photo under a new filename. */
    image: {
      src: "/images/about/story-photo.webp",
      alt: "Three team members talking around a laptop at a table in the office",
      width: 944,
      height: 468,
    },
  },
  values: {
    heading: "What we stand for.",
    intro: "The values that guide how we work, build and support the businesses we serve.",
    values: [
      { icon: "target", title: ["Solve real", "problems"] },
      { icon: "handshake", title: ["Keep it", "simple"] },
      { icon: "layers", title: ["Build it", "right"] },
      { icon: "team", title: ["Grow", "with you"] },
    ] as const,
  },
  team: {
    eyebrow: "The team",
    heading: "Meet the team.",
    intro: "A lean, hands-on team of developers, designers and problem-solvers who care about building things that work.",
    action: { label: "See how we work", href: routes.work },
    members: [
      {
        name: "Roland Oodo",
        role: "Lead Engineer",
        photo: { src: "/images/about/roland.webp", alt: "Portrait of Roland Oodo, Lead Engineer", width: 896, height: 1195 },
      },
      // PLACEHOLDER: the three cards below are mockup crops and mockup roles, kept until the real team members and photos are supplied.
      {
        role: "Product & Design",
        photo: { src: "/images/about/team-product-design.webp", alt: "Portrait of our product and design lead", width: 416, height: 360 },
      },
      {
        role: "Software Engineer",
        photo: { src: "/images/about/team-software-engineer.webp", alt: "Portrait of one of our software engineers", width: 416, height: 360 },
      },
      {
        role: "Engineering Support",
        photo: { src: "/images/about/team-engineering-support.webp", alt: "Portrait of our engineering support lead", width: 416, height: 360 },
      },
    ],
  },
  closingCta: {
    /** Mockup line breaks. */
    heading: ["Let’s build", "something together."],
    text: "Have a business challenge, an idea or a project you want to explore?",
    action: { label: "Start a Conversation", href: routes.contact },
    background: caseStudyClosingCta.background,
  },
};
