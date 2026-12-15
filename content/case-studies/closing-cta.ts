import { routes } from "../routes";

/** Closing band shared by every case study page. Text is from the Deski mockup. */
export const caseStudyClosingCta = {
  /** Mockup line breaks. */
  heading: ["Need something", "similar for your business?"],
  text: "Let’s talk about your business, the challenges you’re facing and how we can build a solution that actually fits.",
  action: { label: "Start a Conversation", href: routes.contact },
  /** Decorative: plum panel with a glowing arc along the bottom edge. */
  background: { src: "/images/work/case-study-cta-glow.webp", alt: "", width: 2172, height: 724 },
};
