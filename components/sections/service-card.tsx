import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code, Layers, ShoppingCart, type LucideIcon } from "lucide-react";
import type { Service } from "@/content/services";
import type { ImageAsset } from "@/content/types";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const serviceIcons: Record<string, LucideIcon> = {
  "websites-and-online-stores": ShoppingCart,
  "business-software": Layers,
  "app-and-software-development": Code,
};

type ServiceCardProps = { service: Service; image: ImageAsset };

/** Whole card is one link to the service page. */
export function ServiceCard({ service, image }: ServiceCardProps) {
  const Icon = serviceIcons[service.slug] ?? Layers;

  return (
    <Link
      href={service.href}
      className="group surface-light flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface shadow-subtle transition-shadow duration-200 hover:shadow-floating"
    >
      <div className="relative aspect-[15/7] w-full">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="relative flex flex-1 flex-col px-5 pb-6 lg:px-8">
        <span
          aria-hidden="true"
          className="-mt-6 flex size-12 items-center justify-center rounded-button bg-surface text-apricot shadow-subtle"
        >
          <Icon className="size-6" strokeWidth={1.75} />
        </span>
        <Heading level={3} className="mt-4 max-w-[15ch]">
          {service.headline}
        </Heading>
        <div className="mt-3 flex items-end justify-between gap-4">
          <Text>{service.summary}</Text>
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-apricot text-ink transition-transform duration-200 group-hover:translate-x-1"
          >
            <ArrowRight className="size-5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
