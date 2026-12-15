import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { serviceStructuredData } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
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

const service = getService("business-software");

export const metadata = pageMetadata(businessSoftwarePage.metadata, service.href);

/** Service page: Business Software. */
export default function BusinessSoftwarePage() {
  const { hero: heroContent, benefits, result, useCases, showcase, process: processContent, closingCta } = businessSoftwarePage;
  const { breadcrumb, ...hero } = heroContent;
  const { items: useCaseItems, ...useCasesCopy } = useCases;
  const { projectSlug, ...showcaseCopy } = showcase;
  return (
    <>
      <JsonLd data={serviceStructuredData({ name: service.name, description: businessSoftwarePage.metadata.description, path: service.href })} />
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
