import { routes } from "@/content/routes";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { workPage } from "@/content/pages/work";
import { getProject, projectCategories } from "@/content/projects";
import { getCaseStudy } from "@/content/case-studies";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/text";
import { ProjectFilter } from "../_sections/work/project-filter";
import { ProjectCard } from "../_sections/work/project-card";

export const metadata = pageMetadata(workPage.metadata, routes.work);

/** Work: the projects we've built. */
export default function WorkPage() {
  const { eyebrow, ...hero } = workPage.hero;
  const { closingCta } = workPage;
  const { filterAllLabel, emptyMessage, linkLabel, items } = workPage.projects;
  const categoryLabel = new Map<string, string>(projectCategories.map((category) => [category.id, category.label]));
  return (
    <>
      <PageHero kicker={<Eyebrow tone="accent">{eyebrow}</Eyebrow>} {...hero} />
      {/* Target of the hero's "Watch our work"; scroll margin clears the sticky header. */}
      <Section id="projects" spacing="compact" className="scroll-mt-16 lg:scroll-mt-20">
        <ProjectFilter
          allLabel={filterAllLabel}
          categories={projectCategories}
          emptyMessage={emptyMessage}
          items={items.map(({ projectSlug, image, ...card }, index) => {
            const project = getProject(projectSlug);
            return {
              id: project.slug,
              categoryId: project.categoryId,
              content: (
                <ProjectCard
                  {...card}
                  name={project.name}
                  tag={categoryLabel.get(project.categoryId) ?? ""}
                  image={image}
                  href={getCaseStudy(project.slug) ? project.href : undefined}
                  linkLabel={linkLabel}
                  imageSide={index % 2 === 0 ? "left" : "right"}
                />
              ),
            };
          })}
        />
      </Section>
      <CtaBand {...closingCta} surround="canvas" />
    </>
  );
}
