import type { CaseStudyFact } from "@/content/case-studies/types";
import { Container } from "@/components/ui/container";
import { caseStudyIcons } from "./case-study-icons";

type FactsStripProps = { projectName: string; facts: readonly CaseStudyFact[] };

/**
 * The project at a glance, under the hero: icon, label and value. Stacked on
 * phones, two columns from sm, one divided row from xl where each column takes
 * the width its text needs (a long list of areas gets more room).
 */
export function FactsStrip({ projectName, facts }: FactsStripProps) {
  return (
    <section aria-label={`${projectName} at a glance`} className="border-b border-border bg-lavender">
      <Container>
        <dl className="grid gap-x-8 gap-y-6 py-8 sm:grid-cols-2 xl:flex xl:gap-0 xl:py-7">
          {facts.map((fact) => {
            const Icon = caseStudyIcons[fact.icon];
            return (
              <div
                key={fact.label}
                className="flex items-start gap-4 xl:flex-auto xl:border-border xl:not-first:border-l xl:not-first:pl-6 xl:not-last:pr-6"
              >
                <Icon aria-hidden="true" className="size-9 shrink-0 text-purple" strokeWidth={1.75} />
                <div>
                  <dt className="text-body-lg font-semibold text-ink">{fact.label}</dt>
                  <dd className="mt-0.5 text-small text-ink-body">{fact.value}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}
