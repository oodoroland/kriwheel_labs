import { MonitorPlay } from "lucide-react";
import type { Project } from "@/content/projects";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { Container } from "@/components/ui/container";
import { DemoVideo, type VideoSource } from "@/components/ui/demo-video";
import { Heading } from "@/components/ui/heading";
import { TextLink } from "@/components/ui/text-link";
import { Eyebrow, Text } from "@/components/ui/text";
import { ShowcaseStroke } from "./showcase-stroke";

export type ProjectDemo = {
  /** Empty until the recording is supplied: a labelled placeholder shows instead. */
  sources: readonly VideoSource[];
  poster?: string;
  label: string;
  /** Pixel size of the recording: the browser frame takes its aspect ratio. */
  media?: { width: number; height: number };
  /** Live address for the browser bar, once confirmed. */
  address?: string;
};

type ProjectShowcaseProps = {
  eyebrow: string;
  /** Lines break as given from xl (side by side); flows as one paragraph when stacked. */
  heading: readonly string[];
  text: string;
  linkLabel: string;
  project: Project;
  demo: ProjectDemo;
};

/** A real project in a soft panel: story on the left, product demo recording on the right. Stacks below xl. */
export function ProjectShowcase({ eyebrow, heading, text, linkLabel, project, demo }: ProjectShowcaseProps) {
  return (
    <section className="overflow-x-clip bg-canvas pb-10 lg:pb-14">
      {/* Clip, not hidden: the demo slides in from the right and would overhang narrow screens; clip keeps its scroll-driven reveal. */}
      <Container>
        {/* Warm pink top-left to mauve bottom-right. Text keeps its mockup width; the demo takes the rest. */}
        <div
          data-showcase-panel
          className="surface-light grid items-center gap-10 rounded-visual bg-linear-to-br from-peach/35 to-orchid/25 p-6 md:p-10 lg:-mx-2 xl:grid-cols-[auto_1fr] xl:gap-12 xl:py-10 xl:pr-10 xl:pl-14"
        >
          <div className="relative max-w-sm">
            <Eyebrow tone="oxblood">{eyebrow}</Eyebrow>
            <Heading level={2} size="h3" className="mt-3 font-extrabold">
              {heading.map((line) => (
                <span key={line} className="xl:block">
                  {line}{" "}
                </span>
              ))}
            </Heading>
            <Text tone="strong" className="mt-3">
              {text}
            </Text>
            <TextLink href={project.href} className="mt-3">
              {linkLabel}
            </TextLink>
            {/*
              Links the story to the demo across the column gap. Side by side only (xl):
              the copy column is a fixed 384px there, so the space after the link is constant.
            */}
            <ShowcaseStroke className="absolute -right-9 -bottom-6 hidden h-18 w-44 text-orchid xl:block" />
          </div>

          <BrowserFrame
            address={demo.address}
            media={demo.media}
            className="motion-reveal-right"
          >
            {demo.sources.length > 0 ? (
              <DemoVideo sources={demo.sources} poster={demo.poster} label={demo.label} />
            ) : (
              <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 bg-linear-to-br from-purple to-midnight text-white/80">
                <MonitorPlay aria-hidden="true" className="size-10" strokeWidth={1.5} />
                <p className="text-small font-semibold">Product demo coming soon</p>
              </div>
            )}
          </BrowserFrame>
        </div>
      </Container>
    </section>
  );
}
