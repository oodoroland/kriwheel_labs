import type { Metadata } from "next";
import { appDevelopmentPage } from "@/content/pages/app-and-software-development";
import { PageHero } from "@/components/sections/page-hero";
import { BenefitStrip } from "@/components/sections/benefit-strip";
import { ResultHighlight } from "@/components/sections/result-highlight";
import { UseCases } from "@/components/sections/use-cases";
import { ProcessJourney } from "@/components/sections/process-journey";
import { CtaBand } from "@/components/sections/cta-band";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export const metadata: Metadata = appDevelopmentPage.metadata;

/** Service page: App & Software Development. */
export default function AppDevelopmentPage() {
  const { hero: heroContent, benefits, result, projectTypes, process: processContent, closingCta } = appDevelopmentPage;
  const { breadcrumb, ...hero } = heroContent;
  const { items: projectTypeItems, ...projectTypesCopy } = projectTypes;
  return (
    <>
      <PageHero variant="service" kicker={<Breadcrumb {...breadcrumb} />} {...hero} />
      <BenefitStrip label={benefits.label} benefits={benefits.items} />
      <ResultHighlight {...result} />
      <UseCases {...projectTypesCopy} useCases={projectTypeItems} />
      <ProcessJourney {...processContent} />
      <CtaBand {...closingCta} surround="canvas" />
    </>
  );
}
