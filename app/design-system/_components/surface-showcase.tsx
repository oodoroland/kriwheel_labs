import { Section, type SectionTone } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Card } from "@/components/ui/card";
import { Breadcrumb } from "@/components/ui/breadcrumb";

const darkTones: SectionTone[] = ["dark", "plum"];

const tones: SectionTone[] = ["canvas", "surface", "soft", "dark", "plum"];

export function SurfaceShowcase() {
  return (
    <>
      {tones.map((tone) => (
        <Section key={tone} tone={tone}>
          {/* Breadcrumb is apricot: dark surfaces only. */}
          {darkTones.includes(tone) && (
            <Breadcrumb trail={[{ label: "What we do", href: "#" }]} current="Breadcrumb example" className="mb-4" />
          )}
          <Heading level={2} size="h3">
            Section tone: {tone}
          </Heading>
          <Text className="mt-2 max-w-reading">
            Text colours adapt to the surface automatically.
          </Text>
          <Text tone="muted" size="small" className="mt-1">
            Muted text on {tone}.
          </Text>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card>
              <Heading level={3} size="h4">Flat card</Heading>
              <Text className="mt-2">Cards reset to light-surface text colours.</Text>
            </Card>
            <Card elevation="raised">
              <Heading level={3} size="h4">Raised card</Heading>
              <Text tone="muted" className="mt-2">Floating shadow for busy backgrounds.</Text>
            </Card>
          </div>
        </Section>
      ))}
    </>
  );
}
