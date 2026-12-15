import Image from "next/image";
import {
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  FlaskConical,
  MapPin,
  Package,
  Pill,
  ShoppingCart,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ImageAsset } from "@/content/types";
import { Heading } from "@/components/ui/heading";
import { TextLink } from "@/components/ui/text-link";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/cn";

const featureIcons = {
  cart: ShoppingCart,
  box: Package,
  chart: ChartNoAxesColumnIncreasing,
  calendar: CalendarDays,
  users: Users,
  flask: FlaskConical,
  pill: Pill,
  pin: MapPin,
} satisfies Record<string, LucideIcon>;

export type ProjectFeature = { icon: keyof typeof featureIcons; label: string };

type ProjectCardProps = {
  name: string;
  /** Category label, shown as a tag. */
  tag: string;
  heading: string;
  text: string;
  features: readonly ProjectFeature[];
  image: ImageAsset;
  /** Case study page; omitted while the project has none (no link shown). */
  href?: string;
  linkLabel: string;
  /** Side of the image from xl; stacked layouts always put it first. */
  imageSide: "left" | "right";
};

/** One project on the Work page: product picture beside its story, key features and a case study link. */
export function ProjectCard({ name, tag, heading, text, features, image, href, linkLabel, imageSide }: ProjectCardProps) {
  return (
    <article className="surface-light grid overflow-clip rounded-visual border border-border bg-surface shadow-subtle xl:grid-cols-2">
      {/* Side by side from xl only: narrower columns crop the devices out of the picture. */}
      <div className={cn("relative aspect-video md:aspect-2/1 xl:aspect-auto xl:min-h-80", imageSide === "right" && "xl:order-last")}>
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 50vw, 100vw" className="object-cover" />
      </div>

      <div className="p-6 md:p-10 xl:self-center xl:px-12">
        <p className="w-fit rounded-sm bg-lavender px-3 py-1 text-small font-semibold text-purple">{tag}</p>
        <Heading level={2} size="h3" className="mt-4 font-extrabold">
          {heading}
        </Heading>
        <Text tone="strong" className="mt-3">
          {text}
        </Text>

        {/* Phones: a grid with no orphan (three across, or two by two). One divided row from sm. */}
        <ul
          className={cn(
            "mt-6 grid gap-y-5 sm:flex sm:divide-x sm:divide-border",
            features.length % 2 === 0 ? "grid-cols-2" : "grid-cols-3",
          )}
        >
          {features.map((feature) => {
            const Icon = featureIcons[feature.icon];
            return (
              <li
                key={feature.label}
                className="flex flex-col items-center gap-2 px-1 text-center text-small text-(color:--heading-color) sm:flex-1 sm:px-3"
              >
                <Icon aria-hidden="true" className="size-7 text-purple" strokeWidth={1.75} />
                {feature.label}
              </li>
            );
          })}
        </ul>

        {href && (
          <TextLink href={href} className="mt-6">
            {linkLabel}
            <span className="sr-only">: {name}</span>
          </TextLink>
        )}
      </div>
    </article>
  );
}
