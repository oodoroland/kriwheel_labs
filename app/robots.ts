import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Everything is crawlable except the internal design-system reference page. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/design-system" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
