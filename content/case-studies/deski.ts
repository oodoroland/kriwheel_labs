import { routes } from "../routes";
import { hero as homeHero } from "../home";
import type { CaseStudy } from "./types";

/** Deski case study. Text is from the mockup. */
export const deski: CaseStudy = {
  projectSlug: "deski",
  metadata: {
    title: "Deski Case Study: Online Store & Inventory",
    description:
      "From scattered DMs and manual stock checks to a smooth shopping experience and a simple way to manage orders, products and inventory.",
  },
  hero: {
    badge: "Case Study",
    headlineLead: "Deski —",
    headlineAccent: "a modern",
    headlineAfter: ["online", "shop and operations system", "for a hair business."],
    intro:
      "From scattered DMs and manual stock checks to a smooth shopping experience and a simple way to manage orders, products and inventory.",
    // PLACEHOLDER: replace with the live Deski store URL once confirmed.
    primaryAction: { label: "View Live Project", href: routes.contact },
    // VERIFY: jumps to the experience section until a walkthrough video is placed on the page.
    secondaryAction: { label: "Watch Walkthrough", href: `${routes.work}/deski#experience` },
    /** The real Deski storefront and admin, same picture as the homepage hero. */
    visual: homeHero.visual,
  },
  facts: [
    // VERIFY: industry, role and timeline from the mockup.
    { icon: "cart", label: "Industry", value: "Hair & Beauty Retail" },
    { icon: "target", label: "Our Role", value: "Design, Build, Deploy" },
    { icon: "layers", label: "Key Areas", value: "Storefront, Orders, Inventory, Customers, Manual Orders" },
    { icon: "calendar", label: "Timeline", value: "Phased delivery" },
  ],
  challenge: {
    eyebrow: "The challenge",
    heading: ["A great product, but too", "much manual work."],
    text: "The business was getting customers and orders mainly through WhatsApp and Instagram. It worked, but it was hard to keep up with price questions, stock availability and orders across different chats.",
    points: [
      "Repeated questions about prices and lengths.",
      "Orders scattered across multiple chat channels.",
      "No clear, up-to-date view of what’s in stock.",
      "Risk of taking orders for items that are no longer available.",
    ],
  },
  solution: {
    eyebrow: "The solution",
    heading: ["A simple, complete system", "built for the business."],
    text: "We built a customer-facing shop for easy browsing and ordering, and a clean admin system for managing products, orders, stock and customers in one place.",
    points: [
      "A video-first shopping experience to showcase hair.",
      "Customers can choose variants (e.g. length, colour) and order online.",
      "Real-time stock with reserved items to prevent double selling.",
      "Manual orders (WhatsApp, Instagram, phone, walk-in) with stock hold.",
    ],
  },
  experience: {
    eyebrow: "The experience",
    heading: "From discovery to fulfilment.",
    intro: "A closer look at how it works for both customers and the business.",
    // PLACEHOLDER: images are crops from the mockup; replace with real screens (new filenames).
    steps: [
      {
        icon: "cart",
        title: "Discover",
        text: "Shoppers explore hair in a clean, video-first experience that feels like social media.",
        image: {
          src: "/images/work/deski/experience-discover.webp",
          width: 464,
          height: 388,
          alt: "Deski on a phone: a product video of a model with long wavy hair, with like and share buttons",
        },
      },
      {
        icon: "sliders",
        title: "Configure",
        text: "Choose the length, colour and other options, see the price and add to cart.",
        image: {
          src: "/images/work/deski/experience-configure.webp",
          width: 436,
          height: 388,
          alt: "Deski product page for a Bone Straight Wig with length and colour options, the price and an Add to Cart button",
        },
      },
      {
        icon: "box",
        title: "Order",
        text: "Place an order online or through the business (WhatsApp, Instagram, phone or walk-in).",
        image: {
          src: "/images/work/deski/experience-order.webp",
          width: 406,
          height: 388,
          alt: "Deski order confirmation screen for order DH-0042 with a View Order button",
        },
      },
      {
        icon: "chart",
        title: "Manage & Fulfil",
        text: "The business tracks orders, manages stock, records manual sales and keeps customer details in one place.",
        image: {
          src: "/images/work/deski/experience-manage.webp",
          width: 520,
          height: 388,
          alt: "Deski Admin on a laptop: the orders list with pending and completed orders",
        },
      },
    ],
  },
  decisions: {
    eyebrow: "Key decisions",
    heading: ["Why we built", "it this way."],
    items: [
      { icon: "play", title: "Video first", text: "Helps customers see the hair in real life and buy with confidence." },
      { icon: "layers", title: "Variant-based products", text: "Different lengths, colours and prices handled cleanly." },
      { icon: "lock", title: "Stock with reservation", text: "Items are held when an order is placed to avoid double selling." },
    ],
  },
};
