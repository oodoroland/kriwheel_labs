import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { Container } from "@/components/ui/container";
import { DemoVideo } from "@/components/ui/demo-video";
import { Heading } from "@/components/ui/heading";
import { Eyebrow, Text } from "@/components/ui/text";

type FeaturedProjectProps = { eyebrow: string; linkLabel: string; project: Project };

/**
 * Plum panel, slightly wider than the content column on desktop. With a video, the recording
 * sits in a browser frame at its own aspect ratio (captions stay visible) beside the text
 * from lg; otherwise the image bleeds off the right edge.
 */
export function FeaturedProject({ eyebrow, linkLabel, project }: FeaturedProjectProps) {
  const { video } = project;
  return (
    <section className="bg-canvas pb-6 lg:pb-4">
      <Container>
        <div
          className={cn(
            "surface-dark relative overflow-clip rounded-visual bg-gradient-plum lg:-mx-10",
            video ? "lg:flex lg:items-center" : "lg:min-h-[19.5rem]",
          )}
        >
          <div className={cn("relative z-10 p-6 md:p-10 lg:px-14 lg:py-11", video ? "lg:w-5/12 lg:shrink-0" : "lg:max-w-[42%]")}>
            <Eyebrow tone="accent">{eyebrow}</Eyebrow>
            <Heading level={2} size="h1" className="mt-3">
              {project.name}
            </Heading>
            <Text size="body-lg" className="mt-3 leading-normal">
              {project.summary}
            </Text>
            <Link
              href={project.href}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-body-lg font-semibold text-white underline decoration-apricot decoration-2 underline-offset-8"
            >
              {linkLabel}
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
          {video ? (
            <div className="motion-reveal-right px-4 pb-4 md:px-10 md:pb-10 lg:min-w-0 lg:flex-1 lg:py-10 lg:pr-10 lg:pl-0">
              <BrowserFrame media={{ width: video.width, height: video.height }}>
                <DemoVideo sources={video.sources} poster={video.poster} label={video.label} />
              </BrowserFrame>
            </div>
          ) : (
            <div className="relative aspect-[843/303] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[58%] motion-reveal-right">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-left lg:mask-fade-left"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
