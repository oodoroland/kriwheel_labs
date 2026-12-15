import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

type LegalHeroProps = { eyebrow: string; title: string; intro: string };

/**
 * Light page header for legal documents: a tag, the title and a one-line summary over
 * the lavender background with its glowing arc, from md. On phones the arc would sit
 * behind the text, so the section's own lavender gradient shows instead.
 */
export function LegalHero({ eyebrow, title, intro }: LegalHeroProps) {
  return (
    <section className="surface-light relative overflow-clip border-b border-border bg-linear-to-r from-canvas to-lavender">
      <div className="absolute inset-0 hidden md:block">
        <Image
          src="/images/legal/hero-lavender.webp"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-right-bottom"
        />
      </div>
      <Container className="relative py-12 md:py-16 lg:py-20">
        <p className="inline-block rounded-sm bg-orchid/20 px-3 py-1 text-small font-semibold text-ink">{eyebrow}</p>
        <Heading level={1} className="mt-4">
          {title}
        </Heading>
        <Text size="body-lg" className="mt-4 max-w-xl md:max-w-md xl:max-w-xl">
          {intro}
        </Text>
      </Container>
    </section>
  );
}
