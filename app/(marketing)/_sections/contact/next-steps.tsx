import { ArrowRight } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

type NextStep = {
  /** Bold opening words, on their own line from sm. */
  title: string;
  text: string;
};

type NextStepsProps = {
  /** Heading split at the mockup's line break (from xl). */
  heading: readonly string[];
  steps: readonly NextStep[];
};

/**
 * What follows a message, in one lavender panel: heading beside three numbered
 * steps joined by arrows from xl, above them below it. Steps sit three across
 * from md (arrows from lg) and stack on phones.
 */
export function NextSteps({ heading, steps }: NextStepsProps) {
  return (
    <Section spacing="compact">
      <div className="surface-light flex flex-col gap-8 rounded-visual border border-border bg-linear-to-br from-lavender to-orchid/20 p-6 md:p-10 xl:flex-row xl:items-center xl:gap-8 xl:py-8">
        <Heading level={2} size="h3" className="font-extrabold xl:shrink-0">
          {heading.map((line) => (
            <span key={line} className="xl:block">
              {line}{" "}
            </span>
          ))}
        </Heading>
        <ol className="grid gap-6 md:grid-cols-3 md:gap-4 lg:gap-x-12 xl:flex-1 xl:border-l xl:border-purple/20 xl:pl-8">
          {steps.map((step, index) => (
            <li key={step.title} className="flex items-start gap-4 md:flex-col md:gap-3 lg:relative">
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-purple text-small font-bold text-white shadow-subtle"
              >
                {index + 1}
              </span>
              <p className="text-body-lg leading-snug text-ink">
                <span className="sr-only">Step {index + 1}: </span>
                <strong className="font-bold sm:block">{step.title}</strong> {step.text}
              </p>
              {/* In the space after the short text, about midway to the next step (as in the mockup). */}
              {index < steps.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute top-12 right-6 hidden size-5 text-ink lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
