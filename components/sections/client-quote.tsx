import Image from "next/image";
import type { ImageAsset } from "@/content/types";
import { Container } from "@/components/ui/container";
import { Text } from "@/components/ui/text";
import { VerticalRule } from "@/components/ui/vertical-rule";

type ClientQuoteProps = {
  /** Accessible name of the section (there is no visible heading). */
  label: string;
  quote: string;
  client: string;
  sector: string;
  logo: ImageAsset;
  /** Decorative portrait on the left, from md. */
  photo?: ImageAsset;
};

/**
 * One client's words about a project, in a plum panel: portrait | quote | client | logo.
 * Quote and client stack below xl; the portrait is hidden on phones. No bottom padding:
 * the closing CTA band below sets the gap.
 */
export function ClientQuote({ label, quote, client, sector, logo, photo }: ClientQuoteProps) {
  return (
    <section aria-label={label} className="bg-canvas">
      <Container>
        <div className="surface-dark grid overflow-clip rounded-visual bg-gradient-plum md:grid-cols-[2fr_5fr] lg:-mx-2 xl:grid-cols-[1fr_3fr]">
          {photo && (
            <div className="relative hidden md:block">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1200px) 320px, 30vw"
                className="mask-fade-right object-cover object-top"
              />
            </div>
          )}
          <figure className="flex flex-col gap-6 p-6 md:p-8 xl:flex-row xl:items-center xl:gap-10 xl:py-8 xl:pr-12">
            <blockquote className="flex gap-3 xl:flex-1">
              <span aria-hidden="true" className="font-serif text-display leading-none text-apricot">
                &ldquo;
              </span>
              <p className="font-serif text-body-lg leading-snug text-(color:--heading-color) italic">&ldquo;{quote}&rdquo;</p>
            </blockquote>
            <VerticalRule tone="inverse" className="hidden h-32 xl:block" />
            <figcaption className="flex items-center gap-6 xl:shrink-0 xl:gap-10">
              <div>
                <p className="font-display font-bold text-(color:--heading-color)">{client}</p>
                <Text size="small">{sector}</Text>
              </div>
              <VerticalRule tone="inverse" className="h-12" />
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="h-10 w-auto brightness-0 invert"
              />
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
