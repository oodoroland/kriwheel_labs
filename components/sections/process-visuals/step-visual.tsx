import { BriefVisual, type BriefVisualProps } from "./brief-visual";
import { BuildVisual, type BuildVisualProps } from "./build-visual";
import { DesignVisual, type DesignVisualProps } from "./design-visual";
import { DiscoveryVisual, type DiscoveryVisualProps } from "./discovery-visual";
import { LaunchVisual, type LaunchVisualProps } from "./launch-visual";
import { PipelineVisual, type PipelineVisualProps } from "./pipeline-visual";
import { ReleaseVisual, type ReleaseVisualProps } from "./release-visual";
import { RoadmapVisual, type RoadmapVisualProps } from "./roadmap-visual";

/**
 * A process step's illustration: which one, and its copy. Websites and business software
 * use discovery → design → build → launch (a store); app development uses
 * brief → roadmap → pipeline → release (product-neutral).
 */
export type StepVisualSpec =
  | ({ kind: "discovery" } & DiscoveryVisualProps)
  | ({ kind: "design" } & DesignVisualProps)
  | ({ kind: "build" } & BuildVisualProps)
  | ({ kind: "launch" } & LaunchVisualProps)
  | ({ kind: "brief" } & BriefVisualProps)
  | ({ kind: "roadmap" } & RoadmapVisualProps)
  | ({ kind: "pipeline" } & PipelineVisualProps)
  | ({ kind: "release" } & ReleaseVisualProps);

export function StepVisual({ visual }: { visual: StepVisualSpec }) {
  switch (visual.kind) {
    case "discovery":
      return <DiscoveryVisual {...visual} />;
    case "design":
      return <DesignVisual {...visual} />;
    case "build":
      return <BuildVisual {...visual} />;
    case "launch":
      return <LaunchVisual {...visual} />;
    case "brief":
      return <BriefVisual {...visual} />;
    case "roadmap":
      return <RoadmapVisual {...visual} />;
    case "pipeline":
      return <PipelineVisual {...visual} />;
    case "release":
      return <ReleaseVisual {...visual} />;
  }
}
