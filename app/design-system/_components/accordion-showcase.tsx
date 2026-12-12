import { CircleHelp } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Accordion, AccordionItem } from "@/components/ui/accordion";

export function AccordionShowcase() {
  return (
    <Section tone="canvas">
      <Heading level={2} size="h3">
        Accordion
      </Heading>
      <Text className="mt-2 max-w-reading">Native details/summary. Items with the same name open one at a time.</Text>
      <Accordion className="mt-6 max-w-reading">
        <AccordionItem name="ds-accordion" defaultOpen title="Open item with icon" icon={<CircleHelp className="size-6" />}>
          <p>Answer text is indented to line up with the title.</p>
        </AccordionItem>
        <AccordionItem name="ds-accordion" title="Closed item without icon">
          <p>Opening this closes the other item.</p>
        </AccordionItem>
      </Accordion>
    </Section>
  );
}
