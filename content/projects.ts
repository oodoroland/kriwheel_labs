import { routes } from "./routes";
import type { ImageAsset } from "./types";

export type Project = {
  slug: string;
  name: string;
  summary: string;
  href: string;
  image: ImageAsset;
};

export const projects: Project[] = [
  {
    slug: "deski",
    name: "Deski",
    summary: "An online store and business management solution for a hair and beauty brand.",
    href: `${routes.work}/deski`,
    image: {
      src: "/images/home/featured-deski.webp",
      alt: "Deski online store on a laptop and its orders dashboard on a phone",
      width: 843,
      height: 303,
    },
  },
];

export function getProject(slug: string): Project {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
