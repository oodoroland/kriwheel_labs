import type { CSSProperties } from "react";
import type { Service } from "@/content/services";
import type { ImageAsset } from "@/content/types";
import type { NavLink } from "@/content/site";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow } from "@/components/ui/text";
import { TextLink } from "@/components/ui/text-link";
import { ServiceCard } from "./service-card";

type ServicesOverviewProps = {
  eyebrow: string;
  heading: string;
  link?: NavLink;
  services: Service[];
  images: Record<string, ImageAsset>;
};

export function ServicesOverview({ eyebrow, heading, link, services, images }: ServicesOverviewProps) {
  return (
    <Section id="services" spacing="none" className="scroll-mt-16 pt-10 pb-6 lg:scroll-mt-20 lg:pt-11 lg:pb-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading level={2} className="mt-3">
            {heading}
          </Heading>
        </div>
        {link && (
          <TextLink href={link.href} className="shrink-0 self-start whitespace-nowrap md:self-auto">
            {link.label}
          </TextLink>
        )}
      </div>
      <ul className="mt-8 grid gap-6 md:grid-cols-3 lg:-mx-8 lg:gap-10">
        {services.map((service, index) => (
          <li
            key={service.slug}
            className="motion-reveal"
            style={{ "--reveal-order": index } as CSSProperties}
          >
            <ServiceCard service={service} image={images[service.slug]} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
