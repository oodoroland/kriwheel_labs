import Image from "next/image";
import type { ImageAsset } from "@/content/types";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow, Text } from "@/components/ui/text";

type OurStoryProps = {
  eyebrow: string;
  heading: string;
  paragraphs: readonly string[];
  image: ImageAsset;
};

/** Why the company exists: team photo beside two short paragraphs. Side by side from lg (a taller crop at lg to match the wrapped text), photo first on phones. */
export function OurStory({ eyebrow, heading, paragraphs, image }: OurStoryProps) {
  return (
    <Section spacing="compact">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
        <div className="motion-reveal relative aspect-3/2 overflow-clip rounded-visual shadow-subtle md:aspect-2/1 lg:aspect-3/2 xl:aspect-2/1">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <Eyebrow tone="oxblood">{eyebrow}</Eyebrow>
          <Heading level={2} className="mt-3">
            {heading}
          </Heading>
          <div className="mt-5 flex flex-col gap-4">
            {paragraphs.map((paragraph) => (
              <Text key={paragraph} size="body-lg">
                {paragraph}
              </Text>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
