import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { serviceStructuredData } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { appDevelopmentPage } from "@/content/pages/app-and-software-development";
import { PageHero } from "@/components/sections/page-hero";
import { BenefitStrip } from "@/components/sections/benefit-strip";
import { ResultHighlight } from "@/components/sections/result-highlight";
import { UseCases } from "@/components/sections/use-cases";
import { ProcessJourney } from "@/components/sections/process-journey";
import { CtaBand } from "@/components/sections/cta-band";
import { Breadcrumb } from "@/components/ui/breadcrumb";

const service = getService("app-and-software-development");

export const metadata = pageMetadata(appDevelopmentPage.metadata, service.href);

/** Service page: App & Software Development. */
export default function AppDevelopmentPage() {
  const { hero: heroContent, benefits, result, projectTypes, process: processContent, closingCta } = appDevelopmentPage;
  const { breadcrumb, ...hero } = heroContent;
  const { items: projectTypeItems, ...projectTypesCopy } = projectTypes;
  return (
    <>
      <JsonLd data={serviceStructuredData({ name: service.name, description: appDevelopmentPage.metadata.description, path: service.href })} />
      <PageHero variant="service" kicker={<Breadcrumb {...breadcrumb} />} {...hero} />
      <BenefitStrip label={benefits.label} benefits={benefits.items} />
      <ResultHighlight {...result} />
      <UseCases {...projectTypesCopy} useCases={projectTypeItems} />
      <ProcessJourney {...processContent} />
      <CtaBand {...closingCta} surround="canvas" />
    </>
  );
}
