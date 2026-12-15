import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow, Text } from "@/components/ui/text";
import { ColorSwatches } from "./_components/color-swatches";
import { TypeScale } from "./_components/type-scale";
import { ButtonShowcase } from "./_components/button-showcase";
import { SurfaceShowcase } from "./_components/surface-showcase";
import { AvatarShowcase } from "./_components/avatar-showcase";
import { AccordionShowcase } from "./_components/accordion-showcase";
import { MediaShowcase } from "./_components/media-showcase";
import { FormFieldShowcase } from "./_components/form-field-showcase";

export const metadata: Metadata = {
  title: "Design system · Kriwheel Labs",
  robots: { index: false, follow: false },
};

/** Internal reference page: renders every token and base component for visual QA. Development only: a 404 in production builds. */
export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main>
      <Section tone="plum">
        <Eyebrow>Internal reference</Eyebrow>
        <Heading level={1} size="display" className="mt-3">
          Design system
        </Heading>
        <Text size="body-lg" className="mt-4 max-w-reading">
          Tokens and base components. Check this page at mobile, tablet and desktop widths
          after changing anything in app/styles or components/ui.
        </Text>
      </Section>
      <ColorSwatches />
      <TypeScale />
      <ButtonShowcase />
      <SurfaceShowcase />
      <AvatarShowcase />
      <AccordionShowcase />
      <MediaShowcase />
      <FormFieldShowcase />
    </main>
  );
}
