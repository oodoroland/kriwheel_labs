import Image from "next/image";
import type { Client } from "@/content/clients";
import { Container } from "@/components/ui/container";
import { VerticalRule } from "@/components/ui/vertical-rule";
import { cn } from "@/lib/cn";

type TrustedByProps = {
  /** Lines of the label, e.g. ["Trusted by", "growing businesses"]. */
  label: readonly string[];
  clients: Client[];
};

/** Logos per half of the loop: enough that one half is wider than the strip on large screens. */
const MIN_LOGOS_PER_HALF = 8;

/**
 * Logo strip of verified clients (spec §1: keep only with genuine evidence).
 * Logos scroll in an endless loop; under reduced motion they render once, static and wrapped.
 */
export function TrustedBy({ label, clients }: TrustedByProps) {
  const repeat = Math.max(1, Math.ceil(MIN_LOGOS_PER_HALF / clients.length));
  // Two identical halves, so translating by -50% loops seamlessly.
  const logos = Array.from({ length: repeat * 2 }, () => clients).flat();

  return (
    <section aria-label={label.join(" ")} className="bg-lavender">
      <Container className="flex flex-col gap-6 py-6 md:flex-row md:items-center md:gap-10 lg:py-5">
        <p className="shrink-0 text-body-lg leading-tight font-semibold text-ink">
          {label.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <VerticalRule className="hidden h-12 md:block" />
        <div className="min-w-0 flex-1 overflow-hidden motion-safe:mask-fade-x">
          <ul className="motion-marquee flex flex-wrap items-center justify-center gap-x-10 gap-y-6 motion-safe:w-max motion-safe:flex-nowrap motion-safe:gap-0">
            {logos.map((client, index) => {
              const isCopy = index >= clients.length;
              return (
                <li
                  key={`${client.name}-${index}`}
                  aria-hidden={isCopy || undefined}
                  className={cn("shrink-0 motion-safe:pr-12 lg:motion-safe:pr-16", isCopy && "motion-reduce:hidden")}
                >
                  <Image
                    src={client.logo.src}
                    alt={isCopy ? "" : client.logo.alt}
                    width={client.logo.width}
                    height={client.logo.height}
                    className="h-10 w-auto lg:h-12"
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
