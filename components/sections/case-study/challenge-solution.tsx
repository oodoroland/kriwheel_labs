import type { CaseStudyStory } from "@/content/case-studies/types";
import { Heading } from "@/components/ui/heading";
import { ListMark } from "@/components/ui/list-mark";
import { Section } from "@/components/ui/section";
import { Eyebrow, Text } from "@/components/ui/text";
import { cn } from "@/lib/cn";

const sides = {
  challenge: { panel: "from-peach/40 to-peach/10", eyebrow: "oxblood", mark: "cross" },
  solution: { panel: "from-lavender to-orchid/20", eyebrow: "purple", mark: "check" },
} as const;

type ChallengeSolutionProps = { challenge: CaseStudyStory; solution: CaseStudyStory };

/** The problem (warm panel, red crosses) beside what we built (lavender panel, purple ticks). Stacks below lg. */
export function ChallengeSolution({ challenge, solution }: ChallengeSolutionProps) {
  return (
    <Section spacing="compact">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <StoryPanel side="challenge" story={challenge} />
        <StoryPanel side="solution" story={solution} />
      </div>
    </Section>
  );
}

function StoryPanel({ side, story }: { side: keyof typeof sides; story: CaseStudyStory }) {
  const style = sides[side];
  return (
    <article
      className={cn(
        "surface-light rounded-visual border border-border bg-linear-to-br p-6 md:p-10 xl:px-12",
        style.panel,
      )}
    >
      <Eyebrow tone={style.eyebrow}>{story.eyebrow}</Eyebrow>
      <Heading level={2} size="h3" className="mt-3 font-extrabold">
        {story.heading.map((line) => (
          <span key={line} className="xl:block">
            {line}{" "}
          </span>
        ))}
      </Heading>
      <Text tone="strong" className="mt-4">
        {story.text}
      </Text>
      <ul className="mt-6 flex flex-col gap-3">
        {story.points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-body text-ink-body">
            <ListMark kind={style.mark} />
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}
