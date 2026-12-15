import { routes } from "../routes";
import { getService } from "../services";
import { closingCta as homeClosingCta, hero as homeHero } from "../home";

const service = getService("business-software");

/** Copy for /what-we-do/business-software, in section order. Text is from the mockup. */
export const businessSoftwarePage = {
  service,
  metadata: {
    title: "Custom Business Software Development",
    description:
      "Custom software that brings your orders, customers, stock, payments and team into one place, so you spend less time on admin. Get a proposal.",
  },
  hero: {
    breadcrumb: {
      trail: [{ label: "What we do", href: routes.servicesOverview }],
      current: "Business Software",
    },
    headlineLines: ["Stop doing everything", "manually. Run your", "business with"],
    headlineAccent: "less stress.",
    intro:
      "Custom business software that brings your operations, customers, orders, payments and team together in one place.",
    primaryAction: { label: "Get Business Software", href: routes.proposal },
    // VERIFY: should point at a walkthrough video or the Deski case study once it exists.
    secondaryAction: { label: "See it in action", href: routes.work },
    background: homeHero.background,
    /** Transparent WebP: BigMax store admin dashboard with callouts. */
    visual: {
      src: "/images/business/bigmax-dashboard.webp",
      alt: "BigMax store admin dashboard showing orders, verified payments, sales and stock levels",
      width: 1448,
      height: 1086,
    },
  },
  benefits: {
    label: "What you get",
    items: [
      { icon: "chart", label: ["Keep track of", "sales and performance"] },
      { icon: "layers", label: ["Manage stock", "with confidence"] },
      { icon: "customers", label: ["Handle customers", "and orders easily"] },
      { icon: "speed", label: ["Save time and", "reduce costly errors"] },
    ] as const,
  },
  result: {
    eyebrow: "Built around your business",
    heading: ["Software that fits how", "your business actually works."],
    points: [
      "Manage orders, stock, customers and payments.",
      "Automate repetitive tasks and reduce manual work.",
      "Give your team the right tools to work efficiently.",
      "Get clear insights to make better decisions.",
      "Built around your workflow, not a one-size-fits-all tool.",
    ],
    // PLACEHOLDER: crop from the mockup (baked-in stat card removed); replace with the original photo under a new filename.
    image: {
      src: "/images/business/result-owner-laptop.webp",
      alt: "A business owner smiling as he reviews his orders on a laptop",
      width: 876,
      height: 456,
    },
    // VERIFY: mockup figure. Use a real client result (and name the source) or remove before launch.
    stat: { label: "Orders today", value: 28, period: "+40%" },
  },
  useCases: {
    eyebrow: "Common use cases",
    heading: "Business software for different needs.",
    linkLabel: "Learn more",
    // Add an href to each once its page exists: "Learn more" stays hidden until then.
    items: [
      { icon: "retail", title: "Retail & eCommerce", text: "Orders, inventory, customers and sales in one place." },
      { icon: "services", title: "Service Businesses", text: "Bookings, customers, payments and daily operations." },
      {
        icon: "healthcare",
        title: "Healthcare & Clinics",
        text: "Appointments, patient records, labs, pharmacy and payments.",
      },
      {
        icon: "distribution",
        title: "Distribution & Inventory",
        text: "Stock, purchases, suppliers and sales across locations.",
      },
    ] as const,
  },
  showcase: {
    eyebrow: "Real example",
    /** Split at the mockup's line breaks (side-by-side layout only). */
    heading: ["Deski — keeping orders,", "stock and sales in sync."],
    // VERIFY (motion doc §E): Deski is described there as a working demonstration, not a client commission.
    text: "A hair business that now manages orders from its website, social media and walk-ins, with accurate stock and clear sales updates.",
    linkLabel: "See how it works",
    projectSlug: "deski",
    /**
     * Cropped to the app viewport from the supplied admin recording (source-media/deski-admin-master.mp4),
     * silent, 1440px wide. WebM first (smaller), MP4 for Safari. Poster is the recording's first frame.
     */
    demo: {
      sources: [
        { src: "/videos/deski-admin-demo.webm", type: "video/webm" },
        { src: "/videos/deski-admin-demo.mp4", type: "video/mp4" },
      ],
      poster: "/videos/deski-admin-demo-poster.webp",
      media: { width: 1440, height: 674 },
      label:
        "Screen recording of the Deski admin: recording a walk-in order, holding stock, taking payment and approving a customer review",
    },
  },
  process: {
    eyebrow: "Our process",
    heading: ["A clear and", "collaborative approach."],
    /** Underlined with a hand-drawn stroke. Must appear in the heading's last line. */
    headingAccent: "collaborative approach",
    intro: "We work alongside you and your team, so the software fits the way your business already runs.",
    /** Illustrations are decorative (hidden from assistive tech): the step text carries the meaning. */
    steps: [
      { visual: {
          kind: "discovery",
          // PLACEHOLDER: home testimonial avatar; replace with a licensed photo or initials.
          clientAvatar: { src: "/images/home/testimonial-avatar.webp", alt: "", width: 90, height: 90 },
          clientMessage: "We track orders and stock in spreadsheets.",
          reply: "Let’s map how your team works today and where time gets lost.",
          checklistTitle: "Project discovery",
          checklist: ["Current workflow", "Pain points", "Team roles", "Reports you need"],
        }, title: "Understand your business", text: "We learn your workflow, challenges and goals." },
      { visual: { kind: "design", brand: "Deski" }, title: "Plan the solution", text: "We design a practical solution for your operations." },
      { visual: {
          kind: "build",
          brand: "Deski",
          /** Product row from the Deski store recording (frame at 13s). */
          products: { src: "/images/store/process-deski-styles.webp", alt: "", width: 840, height: 335 },
          // VERIFY: matches how projects are actually tested before launch.
          checks: ["Order flow test", "Stock update test", "Team access test"],
        }, title: "Build and test", text: "We develop, test and refine it with your team." },
      {
        visual: {
          kind: "launch",
          /** Deski admin reviews page from the admin recording (1:44), cursor removed. */
          screenshot: { src: "/images/business/process-deski-reviews.webp", alt: "", width: 1080, height: 460 },
          badge: "Live & supported",
        },
        title: "Launch and support",
        text: "We go live, train your team and keep it running smoothly.",
      },
    ] as const,
  },
  closingCta: {
    ...homeClosingCta,
    heading: ["Ready to run your", "business more efficiently?"],
    text: "Let’s build the right business software for your team and operations.",
  },
};
