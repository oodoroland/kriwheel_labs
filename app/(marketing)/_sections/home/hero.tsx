import Image from "next/image";
import { ArrowUpRight, CirclePlay } from "lucide-react";
import { hero } from "@/content/home";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Eyebrow, Text } from "@/components/ui/text";

/**
 * Homepage hero. Sits under the translucent header (negative top margin =
 * header height). Copy is visible immediately; the devices visual sits in the
 * right column from xl (1280px), below the copy on tablet and small laptops,
 * and is hidden on phones.
 */
export function Hero() {
  return (
    <section className="surface-dark relative -mt-16 overflow-hidden bg-gradient-hero pt-16 lg:-mt-20 lg:pt-20">
      <Image
        src={hero.background.src}
        alt={hero.background.alt}
        fill
        preload
        sizes="100vw"
        className="object-cover object-right"
      />
      {/* Below xl the layout stacks and the bright curve sits behind the copy: darken it for contrast. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-midnight/90 via-midnight/75 to-midnight/30 xl:hidden"
      />

      <Container className="relative grid items-center gap-10 pt-10 pb-12 xl:grid-cols-[46%_1fr] xl:gap-6 lg:pb-14">
        <div>
          <Eyebrow tone="accent">{hero.eyebrow}</Eyebrow>
          <Heading level={1} className="mt-4 leading-none">
            {hero.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <em className="block text-apricot">{hero.headlineAccent}</em>
          </Heading>
          <Text size="body-lg" className="mt-6 max-w-xl leading-normal">
            {hero.intro}
          </Text>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={hero.primaryAction.href} size="lg">
              {hero.primaryAction.label}
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </ButtonLink>
            <ButtonLink href={hero.secondaryAction.href} variant="secondaryOnDark" size="lg">
              <CirclePlay aria-hidden="true" className="size-5" />
              {hero.secondaryAction.label}
            </ButtonLink>
          </div>
        </div>

        {/*
          Hidden on phones: too small to read there, and Deski is featured further down.
          From xl it extends to the viewport's right edge so it fills the hero, like the mockup.
        */}
        <div className="motion-settle relative hidden md:block xl:bleed-right">
          {/* Lit floor + contact shadow: ground the devices instead of leaving them floating. */}
          <span aria-hidden="true" className="floor-glow absolute -inset-x-[12%] -bottom-14 h-36" />
          <span aria-hidden="true" className="contact-shadow absolute right-[1%] -bottom-6 left-[6%] h-14" />
          <Image
            src={hero.visual.src}
            alt={hero.visual.alt}
            width={hero.visual.width}
            height={hero.visual.height}
            preload
            quality={90}
            // Matches the rendered column width. 1px below md: the preload still
            // fires on phones, so make it fetch the smallest file.
            sizes="(min-width: 1280px) 54vw, (min-width: 768px) 100vw, 1px"
            className="relative h-auto w-full drop-shadow-device"
          />
        </div>
      </Container>
    </section>
  );
}
