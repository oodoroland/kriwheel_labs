import type { CaseStudy } from "./types";
import { deski } from "./deski";

export type { CaseStudy } from "./types";
export { caseStudyClosingCta } from "./closing-cta";

/** Every published case study. Add a project's file here to give it a page at /work/<slug>. */
export const caseStudies: readonly CaseStudy[] = [deski];

export function getCaseStudy(projectSlug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.projectSlug === projectSlug);
}
