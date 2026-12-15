import { caseStudyClosingCta } from "../case-studies/closing-cta";
import { hero as homeHero } from "../home";
import { routes } from "../routes";
import { services } from "../services";

/** Copy for /contact, in section order. Text is from the mockup. */
export const contactPage = {
  metadata: {
    title: "Contact Us",
    description:
      "Tell us about your project, challenge or idea. Send a message, book a call or reach us on WhatsApp, and we’ll suggest a practical way forward.",
  },
  hero: {
    eyebrow: "Contact",
    headlineLines: ["Let’s talk about your"],
    headlineLead: "business,",
    headlineAccent: ["idea or", "project."],
    intro:
      "Tell us what you’re working on, the challenge you’re trying to solve, or the idea you want to explore. We’ll get back to you quickly.",
    points: [
      // VERIFY: response time is a promise to visitors; confirm it can be kept.
      { icon: "response", title: "Quick response", detail: "(usually within 1 business day)" },
      { icon: "calendar", title: "No obligation", detail: "conversation" },
    ],
    background: homeHero.background,
    /** PLACEHOLDER: crop of the mockup (photo in a glowing lens). Replace with the original artwork under a new filename. */
    photo: {
      src: "/images/contact/hero-photo.webp",
      alt: "A smiling team member explaining an idea at a laptop in a bright office",
      width: 1104,
      height: 814,
    },
  },
  form: {
    heading: "Send us a message",
    labels: {
      name: "Your name",
      email: "Email address",
      topic: "What are you reaching out about?",
      message: "Tell us about your project or business need",
    },
    placeholders: {
      name: "John Doe",
      email: "you@example.com",
      topic: "Select an option",
      message: "A brief description of what you’re working on, your goals, or the challenge you’re facing…",
    },
    /** The options are also the values the server accepts. "Not sure" per spec §6. */
    topics: [...services.map((service) => service.name), "Something else", "I’m not sure yet"],
    submit: "Send Message",
    privacyNote: "We’ll only use your details to reply to you.",
    sent: {
      heading: "Thanks, your message is on its way.",
      text: "We’ll read it and reply by email.",
    },
    failed: "Sorry, we couldn’t send your message just now. Please try again, or reach us another way.",
  },
  options: {
    heading: "Prefer a conversation?",
    /**
     * TEMPORARY wording while there's no booking page. When /book-a-call is built, restore:
     * text "Sometimes it’s easier to talk it through. You can book a short call at a time that works for you."
     * and action { label: "Book a Call", href: routes.bookCall }.
     */
    text: "Sometimes it’s easier to talk it through. Email us or message us on WhatsApp and we’ll set up a short call at a time that works for you.",
  },
  nextSteps: {
    heading: ["What happens", "next?"],
    steps: [
      { title: "We review", text: "your message." },
      { title: "We get in touch", text: "to discuss the details." },
      { title: "We propose", text: "a practical way forward." },
    ],
  },
  closingCta: {
    /** Mockup line breaks. Heading and button only: no supporting line in the mockup. */
    heading: ["Ready to turn your", "idea into something real?"],
    action: { label: "Get a Proposal", href: routes.proposal },
    background: caseStudyClosingCta.background,
  },
} as const;
