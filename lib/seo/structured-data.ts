import { contactDetails, site } from "@/content/site";

/** Stable ids so pages can refer to the organization and website instead of repeating them. */
const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

/**
 * The company and the website, on every page. Contact details come from contactDetails,
 * so they change with it (VERIFY there before launch). Social profiles are left out
 * until their real URLs exist.
 */
export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: `${site.url}/icon.png`,
      description: site.description,
      email: contactDetails.email,
      address: [
        { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
        { "@type": "PostalAddress", addressCountry: "GB" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      url: site.url,
      publisher: { "@id": organizationId },
    },
  ],
};

/** A service page: what we offer, provided by the organization above. */
export function serviceStructuredData({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    provider: { "@id": organizationId },
    areaServed: "Worldwide",
  };
}
