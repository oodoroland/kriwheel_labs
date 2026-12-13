import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow, Text } from "@/components/ui/text";
import { ProcessPath } from "./process-path";
import { BuildVisual, type BuildVisualProps } from "./process-visuals/build-visual";
import { DesignVisual, type DesignVisualProps } from "./process-visuals/design-visual";
import { DiscoveryVisual, type DiscoveryVisualProps } from "./process-visuals/discovery-visual";
import { LaunchVisual, type LaunchVisualProps } from "./process-visuals/launch-visual";

type ProcessVisuals = {
  discovery: DiscoveryVisualProps;
  design: DesignVisualProps;
  build: BuildVisualProps;
  launch: LaunchVisualProps;
};

type ProcessStep = { visual: keyof ProcessVisuals; title: string; text: string };

type ProcessJourneyProps = {
  eyebrow: string;
  /** Lines break as given from sm up. */
  heading: readonly string[];
  /** Part of the last heading line to underline. */
  headingAccent: string;
  intro: string;
  steps: readonly ProcessStep[];
  visuals: ProcessVisuals;
};

function StepVisual({ step, visuals }: { step: ProcessStep; visuals: ProcessVisuals }) {
  switch (step.visual) {
    case "discovery":
      return <DiscoveryVisual {...visuals.discovery} />;
    case "design":
      return <DesignVisual {...visuals.design} />;
    case "build":
      return <BuildVisual {...visuals.build} />;
    case "launch":
      return <LaunchVisual {...visuals.launch} />;
  }
}

/**
 * Numbered steps, each with an illustration. xl: a 2×2 journey joined by a drawn path;
 * md–lg: one step per row, text beside the illustration; phones: stacked.
 */
export function ProcessJourney({ eyebrow, heading, headingAccent, intro, steps, visuals }: ProcessJourneyProps) {
  const lines = heading.slice(0, -1);
  const lastLine = heading.at(-1) ?? "";
  const [beforeAccent, rest = ""] = lastLine.split(headingAccent);
  // Punctuation right after the accent stays inside its box: when the accent wraps on
  // phones, the box fills the line and a lone "." would otherwise drop to a line of its own.
  const [, attached = "", afterAccent = ""] = /^(\S*)([\s\S]*)$/.exec(rest) ?? [];

  return (
    <Section className="relative overflow-clip">
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-peach/15 via-orchid/10 to-canvas" />

      <div className="relative">
        <Eyebrow tone="oxblood">{eyebrow}</Eyebrow>
        <Heading level={2} size="h1" className="mt-3 font-extrabold">
          {lines.map((line) => (
            <span key={line} className="sm:block">
              {line}{" "}
            </span>
          ))}
          {beforeAccent}
          <span className="relative inline-block">
            {headingAccent}
            {attached}
            <svg
              aria-hidden="true"
              viewBox="0 0 300 12"
              preserveAspectRatio="none"
              fill="none"
              className="absolute -bottom-2 left-0 h-3 w-full text-orchid"
            >
              <path
                d="M3 9C80 4 190 2 297 6"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </span>
          {afterAccent}
        </Heading>
        <Text size="body-lg" className="mt-5 max-w-lg">
          {intro}
        </Text>

        <ol className="motion-path-scope relative mt-14 grid gap-16 md:gap-20 xl:mt-12 xl:grid-cols-2 xl:gap-x-12 xl:gap-y-24">
          <ProcessPath className="hidden xl:block" />
          {steps.map((step, index) => (
            <li key={step.title} className="relative grid items-center gap-8 md:grid-cols-[2fr_3fr] md:gap-10 xl:grid-cols-[5fr_7fr] xl:gap-6">
              <div>
                <span
                  aria-hidden="true"
                  className="inline-block bg-linear-to-br from-orchid/70 to-peach bg-clip-text pr-2 text-display font-extrabold text-transparent italic"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Heading level={3} className="mt-2 font-extrabold">
                  {step.title}
                </Heading>
                <Text className="mt-3">{step.text}</Text>
              </div>
              <div aria-hidden="true" className="motion-reveal mx-auto w-full max-w-md">
                <StepVisual step={step} visuals={visuals} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
