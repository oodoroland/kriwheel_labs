import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Everything is crawlable. (/design-system is a 404 in production, so it needs no rule: listing it would only advertise it.) */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
