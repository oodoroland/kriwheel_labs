import { routes } from "../routes";
import { getService } from "../services";
import { closingCta as homeClosingCta, hero as homeHero } from "../home";

const service = getService("app-and-software-development");

/** Copy for /what-we-do/app-and-software-development, in section order. Text is from the mockup. */
export const appDevelopmentPage = {
  service,
  metadata: {
    title: "App & Software Development",
    description:
      "Whether you’re launching an app, struggling with unreliable software or need experienced developers to help finish a project, we’ll help you move forward.",
  },
  hero: {
    breadcrumb: {
      trail: [{ label: "What we do", href: routes.whatWeDo }],
      current: "App & Software Development",
    },
    headlineLines: ["Get your idea off the", "ground. Get your"],
    headlineLead: "software",
    headlineAccent: "back on track.",
    intro:
      "Whether you’re launching an app, struggling with unreliable software or need experienced developers to help finish a project, we’ll help you move forward.",
    primaryAction: { label: "Start a Project", href: routes.proposal },
    // VERIFY: should point at the process section or a walkthrough once decided.
    secondaryAction: { label: "See how we work", href: routes.work },
    background: homeHero.background,
    /** Transparent: BigMax admin dashboard over a code editor, with the process steps. */
    visual: {
      src: "/images/app/hero-bigmax-dashboard-code.webp",
      alt: "BigMax store dashboard in front of a code editor, beside the steps Plan & Design, Build & Test and Launch & Support",
      width: 1448,
      height: 1086,
    },
  },
  benefits: {
    label: "How we can help",
    items: [
      { icon: "code", label: ["Build new", "apps and platforms"] },
      { icon: "layers", label: ["Improve and", "scale existing systems"] },
      { icon: "wrench", label: ["Rescue and", "stabilise projects"] },
      { icon: "team", label: ["Extend your team", "with skilled developers"] },
    ] as const,
  },
  result: {
    eyebrow: "What we do",
    heading: ["Practical, reliable development", "for real business needs."],
    points: [
      "Build web, mobile and internal business applications.",
      "Improve performance, reliability and user experience.",
      "Integrate with the tools and systems you already use.",
      "Support, maintain and grow your product over time.",
    ],
    // PLACEHOLDER: crop from the mockup; replace with the original photo under a new filename.
    image: {
      src: "/images/app/result-developer.webp",
      alt: "A developer thinking through a problem in front of a screen of code",
      width: 904,
      height: 404,
    },
  },
  projectTypes: {
    eyebrow: "Types of projects",
    heading: "We work on a range of software projects.",
    linkLabel: "Learn more",
    // Add an href to each once its page exists: "Learn more" stays hidden until then.
    items: [
      { icon: "mobile", title: "Mobile Apps", text: "Customer apps, internal tools and on-the-go business apps." },
      { icon: "web", title: "Web Applications", text: "Custom platforms, portals and business systems." },
      { icon: "integrations", title: "Integrations", text: "Connect your software, data and third-party tools." },
      { icon: "support", title: "Product Support", text: "Fix issues, improve features and keep things running." },
    ] as const,
  },
  process: {
    eyebrow: "Our process",
    heading: ["A clear path from idea", "to a successful product."],
    /** Underlined with a hand-drawn stroke. Must appear in the heading's last line. */
    headingAccent: "successful product",
    // Not in the mockup: written to match the other service pages' process intro.
    intro: "Whether you’re starting fresh or picking up an existing project, you always know what’s happening and what comes next.",
    /** Illustrations are decorative (hidden from assistive tech): the step text carries the meaning. Product-neutral: no client named. */
    steps: [
      {
        visual: {
          kind: "brief",
          title: "Project brief",
          modes: ["New idea", "Existing app"],
          activeMode: 1,
          fields: ["Goals", "Users", "Pain points"],
          notes: ["Fewer crashes", "Launch on mobile"],
        },
        title: "Understand",
        text: "We discuss your idea, challenges and goals.",
      },
      {
        visual: {
          kind: "roadmap",
          title: "Roadmap",
          columns: [
            { label: "Now", items: ["Sign-in", "Core screens"] },
            { label: "Next", items: ["Payments", "Alerts"] },
            { label: "Later", items: ["Admin", "Reports"] },
          ],
        },
        title: "Plan",
        text: "We shape the solution, features and approach.",
      },
      {
        visual: {
          kind: "pipeline",
          stages: [
            { label: "Build", state: "done" },
            { label: "Tests", state: "done" },
            { label: "Staging", state: "running" },
          ],
        },
        title: "Build & test",
        text: "We develop, test and refine with your feedback.",
      },
      {
        visual: {
          kind: "release",
          version: "v1.0",
          liveLabel: "Live",
          platforms: [
            { icon: "web", label: "Web" },
            { icon: "mobile", label: "iOS" },
            { icon: "mobile", label: "Android" },
          ],
          status: "All systems normal",
          changelogTitle: "Changelog",
          changelog: [
            { version: "v1.1", label: "In progress", state: "next" },
            { version: "v1.0", label: "Released", state: "released" },
          ],
        },
        title: "Launch & support",
        text: "We go live and stay with you to maintain and grow it.",
      },
    ] as const,
  },
  closingCta: {
    ...homeClosingCta,
    heading: ["Ready to build, improve", "or rescue a project?"],
    text: "Let’s talk about what you’re working on and how we can help.",
  },
};
