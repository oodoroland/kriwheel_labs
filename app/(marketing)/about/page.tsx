import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { aboutPage } from "@/content/pages/about";
import { PageHero } from "@/components/sections/page-hero";
import { BenefitStrip } from "@/components/sections/benefit-strip";
import { CtaBand } from "@/components/sections/cta-band";
import { OurStory } from "../_sections/about/our-story";
import { ValuesPanel } from "../_sections/about/values-panel";
import { TeamSection } from "../_sections/about/team-section";
import { Eyebrow } from "@/components/ui/text";

export const metadata = pageMetadata(aboutPage.metadata, routes.about);

/** About: who we are, why we do it, what we stand for and the team. */
export default function AboutPage() {
  const { hero: heroContent, highlights, story, values, team, closingCta } = aboutPage;
  const { eyebrow, ...hero } = heroContent;
  return (
    <>
      <PageHero kicker={<Eyebrow tone="accent">{eyebrow}</Eyebrow>} {...hero} />
      <BenefitStrip label={highlights.label} benefits={highlights.items} />
      <OurStory {...story} />
      <ValuesPanel {...values} />
      <TeamSection {...team} />
      <CtaBand {...closingCta} tone="plum" />
    </>
  );
}
