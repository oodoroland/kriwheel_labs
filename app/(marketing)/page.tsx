import { clientExperiences, closingCta, faqIntro, featuredWork, hero, metadata as homeMetadata, serviceImages, servicesIntro, trustedBy, whyChooseUs } from "@/content/home";
import { clients } from "@/content/clients";
import { services } from "@/content/services";
import { getProject } from "@/content/projects";
import { homeFaqs } from "@/content/faq";
import { placeholderTestimonials, testimonials } from "@/content/testimonials";
import { TrustedBy } from "@/components/sections/trusted-by";
import { ServicesOverview } from "@/components/sections/services-overview";
import { FeaturedProject } from "@/components/sections/featured-project";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { Eyebrow } from "@/components/ui/text";

export const metadata = pageMetadata(homeMetadata, routes.home);

/**
 * Homepage. Sections in order, from @/components/sections.
 */
export default function HomePage() {
  const { eyebrow, ...heroCopy } = hero;
  return (
    <>
      <PageHero kicker={<Eyebrow tone="accent">{eyebrow}</Eyebrow>} {...heroCopy} />
      <TrustedBy label={trustedBy.label} clients={clients} />
      <ServicesOverview {...servicesIntro} services={services} images={serviceImages} />
      <FeaturedProject
        eyebrow={featuredWork.eyebrow}
        linkLabel={featuredWork.linkLabel}
        project={getProject(featuredWork.projectSlug)}
      />
      {/* REMOVE placeholderTestimonials before launch: layout preview only. */}
      <Testimonials {...clientExperiences} testimonials={[...testimonials, ...placeholderTestimonials]} />
      <Faq {...faqIntro} faqs={homeFaqs} />
      <WhyChooseUs {...whyChooseUs} />
      <CtaBand {...closingCta} />
    </>
  );
}
