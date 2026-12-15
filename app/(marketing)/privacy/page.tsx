import { privacyPolicy } from "@/content/legal/privacy";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { LegalHero } from "@/components/sections/legal/legal-hero";
import { LegalDocument } from "@/components/sections/legal/legal-document";

export const metadata = pageMetadata(privacyPolicy.metadata, routes.privacy);

/** Privacy policy: light header, then the document with its table of contents. */
export default function PrivacyPage() {
  return (
    <>
      <LegalHero {...privacyPolicy.hero} />
      <LegalDocument lastUpdated={privacyPolicy.lastUpdated} sections={privacyPolicy.sections} />
    </>
  );
}
