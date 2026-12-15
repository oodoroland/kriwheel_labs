import { termsAndConditions } from "@/content/legal/terms";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { LegalHero } from "@/components/sections/legal/legal-hero";
import { LegalDocument } from "@/components/sections/legal/legal-document";

export const metadata = pageMetadata(termsAndConditions.metadata, routes.terms);

/** Terms & Conditions: light header, then the document with its table of contents. */
export default function TermsPage() {
  return (
    <>
      <LegalHero {...termsAndConditions.hero} />
      <LegalDocument lastUpdated={termsAndConditions.lastUpdated} sections={termsAndConditions.sections} />
    </>
  );
}
