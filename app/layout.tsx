import type { Metadata } from "next";
import { Hanken_Grotesk, Public_Sans } from "next/font/google";
import { site } from "@/content/site";
import { sharedOpenGraph } from "@/lib/seo/page-metadata";
import { siteStructuredData } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { ConsentManager } from "@/components/analytics/consent-manager";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

/**
 * Site-wide defaults. Pages set their own title, description, canonical URL and social
 * text with pageMetadata (lib/seo). No canonical here: it would be inherited by any page
 * that forgot its own, pointing it at the homepage.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { ...sharedOpenGraph, title: site.name, description: site.description },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${publicSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={siteStructuredData} />
        {children}
        <ConsentManager />
      </body>
    </html>
  );
}
