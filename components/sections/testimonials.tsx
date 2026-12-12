import type { Testimonial } from "@/content/testimonials";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow } from "@/components/ui/text";
import { TestimonialCarousel } from "./testimonial-carousel";

type TestimonialsProps = {
  eyebrow: string;
  /** Lines of the heading; each renders on its own line, so the column is as wide as the longest. */
  heading: readonly string[];
  testimonials: Testimonial[];
};

/**
 * Mockup layout from xl: heading | quote | author + controls, in one flex row
 * (the carousel renders the row; the heading is passed in as its first item). Stacked below xl.
 */
export function Testimonials({ eyebrow, heading, testimonials }: TestimonialsProps) {
  if (testimonials.length === 0) return null;

  return (
    <Section tone="surface" spacing="compact">
      <TestimonialCarousel testimonials={testimonials}>
        <div className="shrink-0">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading level={2} className="mt-3">
            {heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </Heading>
        </div>
      </TestimonialCarousel>
    </Section>
  );
}
