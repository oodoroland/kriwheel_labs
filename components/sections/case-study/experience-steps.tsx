import Image from "next/image";
import type { CaseStudyExperience } from "@/content/case-studies/types";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Eyebrow, Text } from "@/components/ui/text";
import { caseStudyIcons } from "./case-study-icons";

/**
 * The product walkthrough: numbered steps, each a screen with a short caption.
 * Four across from xl, two from md, stacked on phones. Anchor: #experience.
 */
export function ExperienceSteps({ eyebrow, heading, intro, steps }: CaseStudyExperience) {
  return (
    <Section id="experience" spacing="compact" className="scroll-mt-16 lg:scroll-mt-20">
      <Eyebrow tone="oxblood">{eyebrow}</Eyebrow>
      <Heading level={2} size="h3" className="mt-3 font-extrabold">
        {heading}
      </Heading>
      <Text size="body-lg" tone="strong" className="mt-3">
        {intro}
      </Text>
      <ol className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-6 xl:grid-cols-4 xl:gap-x-5">
        {steps.map((step, index) => {
          const Icon = caseStudyIcons[step.icon];
          return (
            <li key={step.title} className="motion-reveal">
              <div className="relative aspect-5/4 overflow-clip rounded-visual shadow-subtle">
                <Image
                  src={step.image.src}
                  alt={step.image.alt}
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-5 flex gap-4 px-1">
                <Icon aria-hidden="true" className="size-8 shrink-0 text-purple" strokeWidth={1.5} />
                <div>
                  <Heading level={3} size="h4">
                    {index + 1}. {step.title}
                  </Heading>
                  <Text className="mt-2">{step.text}</Text>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
