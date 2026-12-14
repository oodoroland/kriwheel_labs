import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { routes } from "@/content/routes";
import { services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { getProject } from "@/content/projects";

/**
 * Every published, indexable page. Add a route here when its page is built; leave out
 * pages that don’t exist yet (insights, booking, proposal) so search engines
 * aren't sent to 404s.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    routes.home,
    ...services.map((service) => service.href),
    routes.work,
    ...caseStudies.map((study) => getProject(study.projectSlug).href),
    routes.about,
    routes.contact,
    routes.privacy,
    routes.terms,
  ];
  return paths.map((path) => ({ url: `${site.url}${path === "/" ? "" : path}` }));
}
