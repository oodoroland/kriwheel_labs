import type { ImageAsset } from "./types";

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Out of 5. */
  rating: number;
  /** Without a photo, the initials are shown. */
  avatar?: ImageAsset;
};

/** VERIFY before launch (spec §12): genuine, attributable feedback only. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "They understood our business, brought practical ideas and delivered a solution that actually works for us. It’s made a real difference to how we sell and manage orders.",
    name: "Mika R.",
    role: "Founder, Wig Studio",
    rating: 5,
    avatar: {
      src: "/images/home/testimonial-avatar.webp",
      alt: "Mika R.",
      width: 90,
      height: 90,
    },
  },
];

/**
 * LAYOUT PREVIEW ONLY: not real feedback (spec §12 forbids invented testimonials).
 * Lengths vary on purpose to test the carousel. Remove before launch and replace
 * with genuine testimonials in `testimonials` above.
 */
export const placeholderTestimonials: Testimonial[] = [
  {
    quote: "Placeholder: a short testimonial to check how one line sits in the card.",
    name: "Sample Client",
    role: "Role, Company name",
    rating: 5,
  },
  {
    quote:
      "Placeholder: a medium-length testimonial. Real feedback here should say what problem the client had, what we built and what changed for their business afterwards.",
    name: "Sample Client",
    role: "Role, Company name",
    rating: 5,
  },
  {
    quote:
      "Placeholder: a long testimonial to test the tallest case. Clients sometimes write several sentences about the process: how the first conversation went, how decisions were explained, how delivery was handled and what support looked like after launch. The card keeps one height for all quotes, so this one sets it.",
    name: "Sample Client",
    role: "Role, Company name",
    rating: 5,
  },
  {
    quote:
      "Placeholder: another medium testimonial, to check the counter and controls once there are five quotes to cycle through.",
    name: "Sample Client",
    role: "Role, Company name",
    rating: 5,
  },
];
