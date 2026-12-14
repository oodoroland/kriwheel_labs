import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { contactPage } from "@/content/pages/contact";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Eyebrow } from "@/components/ui/text";
import { HeroPoints } from "../_sections/contact/hero-points";
import { ContactSection } from "../_sections/contact/contact-section";
import { NextSteps } from "../_sections/contact/next-steps";

export const metadata = pageMetadata(contactPage.metadata, routes.contact);

/** Contact: a message form beside other ways to reach us, what happens next, then a proposal invitation. */
export default function ContactPage() {
  const { eyebrow, points, ...hero } = contactPage.hero;
  return (
    <>
      <PageHero kicker={<Eyebrow tone="accent">{eyebrow}</Eyebrow>} details={<HeroPoints points={points} />} {...hero} />
      <ContactSection />
      <NextSteps {...contactPage.nextSteps} />
      <CtaBand {...contactPage.closingCta} tone="plum" mark />
    </>
  );
}
