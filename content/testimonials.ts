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
