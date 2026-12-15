import { Handshake, Layers, Target, Users, type LucideIcon } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { Text } from "@/components/ui/text";

const valueIcons = {
  target: Target,
  handshake: Handshake,
  layers: Layers,
  team: Users,
} satisfies Record<string, LucideIcon>;

type Value = {
  icon: keyof typeof valueIcons;
  /** Title split at the mockup's line break. */
  title: readonly string[];
};

type ValuesPanelProps = {
  heading: string;
  intro: string;
  values: readonly Value[];
};

/**
 * The company's values in one lavender panel: heading and intro beside four
 * icon + title columns divided by rules (purple-tinted: the border colour
 * disappears on the lavender gradient) from xl, above them below it. Four
 * across from md, two by two on phones.
 */
export function ValuesPanel({ heading, intro, values }: ValuesPanelProps) {
  return (
    <Section spacing="compact">
      <div className="surface-light flex flex-col gap-8 rounded-visual border border-border bg-linear-to-br from-lavender to-orchid/20 p-6 md:p-10 xl:flex-row xl:items-center xl:gap-0 xl:py-8">
        <div className="xl:w-4/12 xl:shrink-0 xl:pr-10">
          <Heading level={2} size="h3" className="font-extrabold">
            {heading}
          </Heading>
          <Text size="body-lg" tone="strong" className="mt-3 max-w-md">
            {intro}
          </Text>
        </div>
        <ul className="grid grid-cols-2 gap-y-8 md:grid-cols-4 xl:flex-1">
          {values.map((value) => {
            const Icon = valueIcons[value.icon];
            return (
              <li
                key={value.icon}
                className="flex flex-col items-center gap-3 px-2 text-center md:border-purple/20 md:not-first:border-l xl:border-l xl:py-2"
              >
                <Icon aria-hidden="true" className="size-10 text-purple" strokeWidth={1.5} />
                <h3 className="text-body-lg leading-snug font-bold text-ink">
                  {value.title.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
