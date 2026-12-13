import Image from "next/image";
import { Check } from "lucide-react";
import type { ImageAsset } from "@/content/types";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow } from "@/components/ui/text";
import { StatCard, type Stat } from "./stat-card";

type ResultHighlightProps = {
  eyebrow: string;
  /** Heading split at the mockup's line break; flows freely on small screens. */
  heading: readonly string[];
  points: readonly string[];
  image: ImageAsset;
  /** Optional metric laid over the photo. Only real, verified figures (spec §12). */
  stat?: Stat;
};

/** Photo (with optional metric card) beside a checklist of outcomes. Stacks below xl (two columns are too narrow at lg). */
export function ResultHighlight({ eyebrow, heading, points, image, stat }: ResultHighlightProps) {
  return (
    <Section spacing="compact">
      {/* xl: the copy column takes its content width so the heading keeps its two lines; the photo fills the rest. */}
      <div className="grid items-center gap-10 xl:grid-cols-[1fr_auto] xl:gap-12">
        <div className="motion-reveal relative">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1280px) 650px, 100vw"
            className="aspect-4/3 h-auto w-full rounded-visual object-cover object-left shadow-subtle md:aspect-auto"
          />
          {stat && (
            // Phones: below the photo, overlapping its edge, so it doesn't cover the subject.
            <StatCard
              {...stat}
              className="relative -mt-12 mr-4 ml-auto w-fit md:absolute md:top-8 md:right-8 md:mt-0 md:mr-0 xl:top-6 xl:right-5"
            />
          )}
        </div>

        <div>
          <Eyebrow tone="oxblood">{eyebrow}</Eyebrow>
          <Heading level={2} className="mt-3">
            {heading.map((line) => (
              <span key={line} className="lg:block">
                {line}{" "}
              </span>
            ))}
          </Heading>
          <ul className="mt-6 flex flex-col gap-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-body-lg text-ink-body">
                <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-purple">
                  <Check className="size-3.5 text-white" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
