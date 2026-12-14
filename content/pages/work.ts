import { routes } from "../routes";
import { closingCta as homeClosingCta, hero as homeHero } from "../home";
import { getProject } from "../projects";

/** Copy for /work, in section order. Text is from the mockup. */
export const workPage = {
  metadata: {
    title: "Our Work: Case Studies",
    description:
      "Case studies of the websites, online stores and business software we’ve built, and how they help businesses sell more and work better.",
  },
  hero: {
    eyebrow: "Work",
    headlineLines: ["Real projects."],
    headlineLead: "Real business",
    headlineAccent: "impact.",
    intro:
      "A look at some of the products we’ve built and how they’re helping businesses work better, serve customers and grow.",
    primaryAction: { label: "Start a Project", href: routes.proposal },
    // VERIFY: jumps to the project list until there is a showreel to play.
    secondaryAction: { label: "Watch our work", href: `${routes.work}#projects` },
    // PLACEHOLDER: the homepage ribbon until the mockup's Work backdrop is supplied.
    background: homeHero.background,
  },
  projects: {
    filterAllLabel: "All Projects",
    emptyMessage: "No projects in this category yet. Check back soon.",
    linkLabel: "View case study",
    /** In display order; images alternate sides from xl. Card images are mockup crops (PLACEHOLDER). */
    items: [
      {
        projectSlug: "deski",
        heading: "Deski — an online shop for a hair business.",
        text: "A complete online store and admin system that lets customers browse, choose variants, place orders and pay online, while the business manages products, stock and orders in one place.",
        features: [
          { icon: "cart", label: "Online ordering" },
          { icon: "box", label: "Inventory & variants" },
          { icon: "chart", label: "Orders & reports" },
        ],
        image: {
          src: "/images/work/deski-card.webp",
          alt: "Deski online store on a laptop and phone, showing wig and hair collections",
          width: 1124,
          height: 656,
        },
      },
      {
        projectSlug: "connect",
        heading: "Connect — a clinic operations system.",
        text: "A connected system for managing patients, appointments, laboratory, pharmacy and payments, with information flowing across each step.",
        features: [
          { icon: "calendar", label: "Appointments" },
          { icon: "users", label: "Patient records" },
          { icon: "flask", label: "Laboratory" },
          { icon: "pill", label: "Pharmacy" },
        ],
        image: getProject("connect").image,
      },
      {
        projectSlug: "polaris",
        heading: "Polaris — field and location operations.",
        text: "A location-based platform for tracking assets, field teams and daily operations across multiple locations.",
        features: [
          { icon: "pin", label: "Asset tracking" },
          { icon: "users", label: "Field teams" },
          { icon: "chart", label: "Operations insight" },
        ],
        image: getProject("polaris").image,
      },
    ] as const,
  },
  closingCta: {
    ...homeClosingCta,
    heading: ["Have a project in mind?"],
    text: "Let’s talk about what you’re building, the challenge you’re solving and how we can help.",
  },
};
