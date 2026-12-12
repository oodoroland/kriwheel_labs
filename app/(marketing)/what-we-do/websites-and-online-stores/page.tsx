import type { Metadata } from "next";
import { websitesPage } from "@/content/pages/websites-and-online-stores";
import { PageHero } from "@/components/sections/page-hero";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export const metadata: Metadata = websitesPage.metadata;

/** Service page: Websites & Online Stores. Built section by section from the mockup. */
export default function WebsitesAndOnlineStoresPage() {
  const { breadcrumb, ...hero } = websitesPage.hero;
  return (
    <>
      <PageHero kicker={<Breadcrumb {...breadcrumb} />} {...hero} />
    </>
  );
}
