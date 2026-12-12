import { routes } from "./routes";
import type { NavLink } from "./site";

export type FaqIcon = "solutions" | "process" | "timeline" | "size" | "support" | "start";

export type FaqItem = {
  icon: FaqIcon;
  question: string;
  answer: string;
  /** Optional next step shown under the answer. */
  action?: NavLink;
};

/**
 * Homepage FAQ (questions and the first answer from the mockup).
 * VERIFY before launch (spec §0, §12): answers 2–6 are drafts. Confirm each matches
 * how we actually work; do not add timelines, prices or guarantees we can't stand behind.
 */
export const homeFaqs: FaqItem[] = [
  {
    icon: "solutions",
    question: "What kind of solutions do you build?",
    answer:
      "We design and build websites, web applications and custom software for businesses — from ecommerce stores and business platforms to internal tools that streamline your operations.",
  },
  {
    icon: "process",
    question: "How does the process work?",
    answer:
      "We start with a free conversation to understand your business and what you want to achieve. We then recommend the right approach, agree the scope and cost with you before work begins, and build in stages so you can see progress and give feedback along the way.",
  },
  {
    icon: "timeline",
    question: "How long does a typical project take?",
    answer:
      "It depends on what we’re building: a focused website takes less time than a custom business platform. After our first conversation we’ll give you a realistic timeline for your project before any work starts.",
  },
  {
    icon: "size",
    question: "Do you work with small businesses or just larger companies?",
    answer:
      "We work with businesses of all sizes, from founders launching their first online store to established teams replacing manual processes. We recommend what fits your stage and budget, not the biggest possible build.",
  },
  {
    icon: "support",
    question: "What happens after the project is launched?",
    answer:
      "We don’t disappear at launch. We can stay on to maintain, support and improve what we’ve built as your business grows, and we make sure you have access to everything that belongs to you.",
  },
  {
    icon: "start",
    question: "How do I get started?",
    answer:
      "Start a conversation with us. Tell us what you’re working on and we’ll arrange a free initial call to explore the best way forward. There’s no obligation.",
    action: { label: "Start a conversation", href: routes.contact },
  },
];
