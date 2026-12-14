import type { NavLink } from "../site";
import type { ImageAsset } from "../types";

/** Icons a case study can use; components/sections/case-study maps each to a glyph. */
export type CaseStudyIcon = "cart" | "target" | "layers" | "calendar" | "sliders" | "box" | "chart" | "play" | "lock";

/** One labelled fact in the strip under the hero (e.g. Industry: Hair & Beauty Retail). */
export type CaseStudyFact = { icon: CaseStudyIcon; label: string; value: string };

/** One side of the challenge/solution pair. */
export type CaseStudyStory = {
  eyebrow: string;
  /** Lines break as given from xl (side by side); flows as one heading when stacked. */
  heading: readonly string[];
  text: string;
  points: readonly string[];
};

/** One step of the walkthrough: a screen and what happens there. */
export type CaseStudyStep = { icon: CaseStudyIcon; title: string; text: string; image: ImageAsset };

/** The product walkthrough, step by step (customer side through to the business side). */
export type CaseStudyExperience = {
  eyebrow: string;
  heading: string;
  intro: string;
  steps: readonly CaseStudyStep[];
};

/** A choice we made in the build and why, shown in the Key decisions panel. */
export type CaseStudyDecision = { icon: CaseStudyIcon; title: string; text: string };

/**
 * Everything one case study page needs. Every project's page uses the same
 * layout (app/(marketing)/work/[slug]); optional sections are skipped when absent.
 */
export type CaseStudy = {
  /** Matches a project in content/projects.ts: name, category and URL come from there. */
  projectSlug: string;
  metadata: { title: string; description: string };
  hero: {
    badge: string;
    /** Lines before the accent line (often none). */
    headlineLines?: readonly string[];
    /** Plain words that open the accent's line. */
    headlineLead?: string;
    /** Italic apricot words. */
    headlineAccent: string;
    /** After the accent: the first continues its line, the rest are lines of their own. */
    headlineAfter?: readonly string[];
    intro: string;
    primaryAction: NavLink;
    secondaryAction: NavLink;
    /** Devices showing the product: transparent PNG. */
    visual: ImageAsset;
    /** Defaults to the shared ribbon backdrop. */
    background?: ImageAsset;
  };
  /** Project at a glance, under the hero. */
  facts: readonly CaseStudyFact[];
  /** What was wrong (red crosses) beside what we built (purple ticks). */
  challenge: CaseStudyStory;
  solution: CaseStudyStory;
  /** Walkthrough; the hero's secondary action can link to it at #experience. */
  experience: CaseStudyExperience;
  decisions: {
    eyebrow: string;
    /** Lines break as given from xl (heading beside the decisions); one heading below it. */
    heading: readonly string[];
    items: readonly CaseStudyDecision[];
  };
};
