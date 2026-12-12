import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow, Text } from "@/components/ui/text";

const sample = "Win more customers. Waste less time.";

export function TypeScale() {
  return (
    <Section>
      <Heading level={2}>Typography</Heading>
      <div className="mt-8 flex flex-col gap-8">
        <Heading level={3} size="display">{sample}</Heading>
        <Heading level={3} size="h1">{sample}</Heading>
        <Heading level={3} size="h2">{sample}</Heading>
        <Heading level={3} size="h3">{sample}</Heading>
        <Heading level={3} size="h4">{sample}</Heading>
        <div className="max-w-reading">
          <Eyebrow>Eyebrow label</Eyebrow>
          <Text size="body-lg" className="mt-2">
            Body large. We build websites, apps and software around the real problems your
            business needs to solve, not just the technology.
          </Text>
          <Text className="mt-4">
            Body. Plain English, natural sentences and concrete business situations. Reading
            width is capped at 720px for comfort.
          </Text>
          <Text size="small" tone="muted" className="mt-4">
            Small, muted. Secondary information and captions.
          </Text>
        </div>
      </div>
    </Section>
  );
}
