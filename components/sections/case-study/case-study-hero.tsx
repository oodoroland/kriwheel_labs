import type { CaseStudy } from "@/content/case-studies";
import type { Project } from "@/content/projects";
import { routes } from "@/content/routes";
import { hero as homeHero } from "@/content/home";
import { PageHero } from "@/components/sections/page-hero";
import { Breadcrumb } from "@/components/ui/breadcrumb";

type CaseStudyHeroProps = { project: Project; hero: CaseStudy["hero"] };

/** Service-style hero with a Work › project breadcrumb and a case study tag. */
export function CaseStudyHero({ project, hero }: CaseStudyHeroProps) {
  const { badge, headlineLines = [], background = homeHero.background, ...rest } = hero;
  return (
    <PageHero
      variant="service"
      kicker={
        <>
          <Breadcrumb trail={[{ label: "Work", href: routes.work }]} current={project.name} />
          <p className="mt-4 w-fit rounded-sm bg-royal px-3 py-1 text-small font-semibold text-white">{badge}</p>
        </>
      }
      headlineLines={headlineLines}
      background={background}
      {...rest}
    />
  );
}
