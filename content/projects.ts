import { routes } from "./routes";
import type { ImageAsset } from "./types";

/** Industries the Work page filters by. VERIFY: labels from the mockup. */
export const projectCategories = [
  { id: "retail", label: "Retail & eCommerce" },
  { id: "healthcare", label: "Healthcare" },
  { id: "operations", label: "Operations" },
  { id: "custom", label: "Custom Systems" },
] as const;

export type ProjectCategoryId = (typeof projectCategories)[number]["id"];

export type Project = {
  slug: string;
  name: string;
  categoryId: ProjectCategoryId;
  summary: string;
  href: string;
  image: ImageAsset;
};

export const projects: Project[] = [
  {
    slug: "deski",
    name: "Deski",
    categoryId: "retail",
    summary: "An online store and business management solution for a hair and beauty brand.",
    href: `${routes.work}/deski`,
    image: {
      src: "/images/home/featured-deski.webp",
      alt: "Deski online store on a laptop and its orders dashboard on a phone",
      width: 843,
      height: 303,
    },
  },
  // DEMO: Connect and Polaris are the mockup's sample projects, shown until real case studies replace them.
  {
    slug: "connect",
    name: "Connect",
    categoryId: "healthcare",
    summary: "A clinic operations system for patients, appointments, laboratory, pharmacy and payments.",
    href: `${routes.work}/connect`,
    image: {
      src: "/images/work/connect-card.webp",
      alt: "Connect Clinic dashboard on a laptop showing today’s appointments, lab requests and prescriptions",
      width: 1106,
      height: 584,
    },
  },
  {
    slug: "polaris",
    name: "Polaris",
    categoryId: "operations",
    summary: "A location-based platform for tracking assets, field teams and daily operations.",
    href: `${routes.work}/polaris`,
    image: {
      src: "/images/work/polaris-card.webp",
      alt: "Polaris map of field locations on a laptop and phone, with counts of assets, teams and tasks",
      width: 1116,
      height: 544,
    },
  },
];

export function getProject(slug: string): Project {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
