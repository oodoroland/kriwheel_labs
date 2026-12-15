import { serializeJsonLd } from "@/lib/seo/json-ld";

/** Structured data for search engines (schema.org), rendered inline in the page. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
