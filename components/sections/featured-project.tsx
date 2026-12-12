import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Eyebrow, Text } from "@/components/ui/text";

type FeaturedProjectProps = { eyebrow: string; linkLabel: string; project: Project };

/** Plum panel, slightly wider than the content column on desktop. */
export function FeaturedProject({ eyebrow, linkLabel, project }: FeaturedProjectProps) {
  return (
    <section className="bg-canvas pb-6 lg:pb-4">
      <Container>
        <div className="surface-dark relative overflow-hidden rounded-visual bg-gradient-plum lg:-mx-10 lg:min-h-[19.5rem]">
          <div className="relative z-10 p-6 md:p-10 lg:max-w-[42%] lg:px-14 lg:py-11">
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
          <div className="relative aspect-[843/303] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[58%] motion-reveal-right">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-left lg:mask-fade-left"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
