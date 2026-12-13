import type { Metadata } from "next";
import { businessSoftwarePage } from "@/content/pages/business-software";
import { PageHero } from "@/components/sections/page-hero";
import { BenefitStrip } from "@/components/sections/benefit-strip";
import { ResultHighlight } from "@/components/sections/result-highlight";
import { UseCases } from "@/components/sections/use-cases";
import { ProjectShowcase } from "@/components/sections/project-showcase";
import { ProcessJourney } from "@/components/sections/process-journey";
import { CtaBand } from "@/components/sections/cta-band";
import { getProject } from "@/content/projects";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export const metadata: Metadata = businessSoftwarePage.metadata;

/** Service page: Business Software. */
export default function BusinessSoftwarePage() {
  const { hero: heroContent, benefits, result, useCases, showcase, process: processContent, closingCta } = businessSoftwarePage;
  const { breadcrumb, ...hero } = heroContent;
  const { items: useCaseItems, ...useCasesCopy } = useCases;
  const { projectSlug, ...showcaseCopy } = showcase;
  return (
    <>
      <PageHero variant="service" kicker={<Breadcrumb {...breadcrumb} />} {...hero} />
      <BenefitStrip label={benefits.label} benefits={benefits.items} />
      <ResultHighlight {...result} />
      <UseCases {...useCasesCopy} useCases={useCaseItems} />
      <ProjectShowcase {...showcaseCopy} project={getProject(projectSlug)} />
      <ProcessJourney {...processContent} />
      <CtaBand {...closingCta} surround="canvas" />
    </>
  );
}
