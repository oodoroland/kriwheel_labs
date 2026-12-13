import type { Metadata } from "next";
import { websitesPage } from "@/content/pages/websites-and-online-stores";
import { PageHero } from "@/components/sections/page-hero";
import { BenefitStrip } from "@/components/sections/benefit-strip";
import { ResultHighlight } from "@/components/sections/result-highlight";
import { ProjectShowcase } from "@/components/sections/project-showcase";
import { ProcessJourney } from "@/components/sections/process-journey";
import { ClientQuote } from "@/components/sections/client-quote";
import { CtaBand } from "@/components/sections/cta-band";
import { getProject } from "@/content/projects";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export const metadata: Metadata = websitesPage.metadata;

/** Service page: Websites & Online Stores. Built section by section from the mockup. */
export default function WebsitesAndOnlineStoresPage() {
  const { hero: heroContent, benefits, result, showcase, process: processContent, clientQuote, closingCta } = websitesPage;
  const { projectSlug, ...showcaseCopy } = showcase;
  const { breadcrumb, ...hero } = heroContent;
  return (
    <>
      <PageHero variant="service" kicker={<Breadcrumb {...breadcrumb} />} {...hero} />
      <BenefitStrip label={benefits.label} benefits={benefits.items} />
      <ResultHighlight {...result} />
      <ProjectShowcase {...showcaseCopy} project={getProject(projectSlug)} />
      <ProcessJourney {...processContent} />
      <ClientQuote {...clientQuote} />
      <CtaBand {...closingCta} surround="canvas" />
    </>
  );
}
