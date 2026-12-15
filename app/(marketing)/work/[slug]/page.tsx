import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, caseStudyClosingCta, getCaseStudy } from "@/content/case-studies";
import { getProject } from "@/content/projects";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { CtaBand } from "@/components/sections/cta-band";
import { CaseStudyHero } from "@/components/sections/case-study/case-study-hero";
import { FactsStrip } from "@/components/sections/case-study/facts-strip";
import { ChallengeSolution } from "@/components/sections/case-study/challenge-solution";
import { ExperienceSteps } from "@/components/sections/case-study/experience-steps";
import { KeyDecisions } from "@/components/sections/case-study/key-decisions";

/**
 * Every section depends on the slug, so there is no shared shell worth streaming
 * around: let navigation wait for the (prerendered) page instead of showing a
 * fallback. A Suspense fallback would also leave no-JS visitors on the fallback.
 */
export const instant = false;

/** One page per case study, prerendered at build time. Other slugs 404. */
export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.projectSlug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  return study ? pageMetadata(study.metadata, getProject(study.projectSlug).href) : {};
}

/** Case study: the same sections for every project, filled from content/case-studies. */
export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();
  const project = getProject(study.projectSlug);
  return (
    <>
      <CaseStudyHero project={project} hero={study.hero} />
      <FactsStrip projectName={project.name} facts={study.facts} />
      <ChallengeSolution challenge={study.challenge} solution={study.solution} />
      <ExperienceSteps {...study.experience} />
      <KeyDecisions {...study.decisions} />
      <CtaBand {...caseStudyClosingCta} tone="plum" />
    </>
  );
}
