import type { CaseStudy } from "@/content/case-studies/types";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Eyebrow, Text } from "@/components/ui/text";
import { VerticalRule } from "@/components/ui/vertical-rule";
import { caseStudyIcons } from "./case-study-icons";

/**
 * The choices behind the build, in one lavender panel: heading beside the
 * decisions from xl, above them below it. Decisions sit three across from lg.
 */
export function KeyDecisions({ eyebrow, heading, items }: CaseStudy["decisions"]) {
  return (
    <Section spacing="compact">
      <div className="surface-light flex flex-col gap-8 rounded-visual border border-border bg-linear-to-br from-lavender to-orchid/20 p-6 md:p-10 xl:flex-row xl:items-center xl:gap-6 xl:py-8">
        <div className="xl:shrink-0">
          <Eyebrow tone="oxblood">{eyebrow}</Eyebrow>
          <Heading level={2} size="h3" className="mt-3 font-extrabold">
            {heading.map((line) => (
              <span key={line} className="xl:block">
                {line}{" "}
              </span>
            ))}
          </Heading>
        </div>
        <VerticalRule className="hidden h-20 xl:block" />
        <ul className="grid gap-6 lg:grid-cols-3 xl:gap-5">
          {items.map((item) => {
            const Icon = caseStudyIcons[item.icon];
            return (
              <li key={item.title} className="flex items-start gap-4">
                <Icon aria-hidden="true" className="size-8 shrink-0 text-purple" strokeWidth={1.5} />
                <div>
                  <h3 className="text-body-lg leading-snug font-bold text-ink">{item.title}</h3>
                  <Text size="small" className="mt-1">
                    {item.text}
                  </Text>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
