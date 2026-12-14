import type { Metadata } from "next";
import { site } from "@/content/site";

/** Title and description of a page, as kept in content/. */
export type PageSeo = { title: string; description: string };

/**
 * Social preview image (1200×630), from the supplied og-image. Set explicitly on every page:
 * Next.js drops an inherited app/opengraph-image file once a page defines its own openGraph.
 * Twitter/X falls back to it too.
 */
const shareImage = {
  url: "/images/brand/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Kriwheel Labs: Win more customers. Waste less time. Build what’s next. Websites, business software and apps.",
};

/** Open Graph fields every page shares. */
export const sharedOpenGraph = { type: "website" as const, siteName: site.name, locale: site.locale, images: shareImage };

/**
 * A page's metadata: title (the root layout appends the brand), description, canonical URL
 * and social preview text. Next.js replaces a parent's openGraph/twitter objects rather than
 * merging them, so every page gets complete ones here. path is relative to site.url.
 */
export function pageMetadata({ title, description }: PageSeo, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...sharedOpenGraph, title, description, url: path },
    twitter: { card: "summary_large_image", title, description },
  };
}
