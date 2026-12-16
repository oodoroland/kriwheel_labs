import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Button, ButtonLink } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";

export function ButtonShowcase() {
  return (
    <>
      <Section tone="surface">
        <Heading level={2}>Buttons</Heading>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <ButtonLink href="#" variant="commercial">Get a Proposal</ButtonLink>
          <Button variant="functional">Confirm Booking</Button>
          <Button variant="secondary">Explore our work</Button>
          <Button variant="tertiary">Read the case study →</Button>
          <Button variant="destructive">Cancel booking</Button>
          <TextLink href="#">Explore all solutions</TextLink>
        </div>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <Button variant="commercial" size="lg">Let&apos;s talk</Button>
          <Button variant="functional" size="xs">Accept</Button>
          <Button variant="functional" loading>Submitting</Button>
          <Button variant="functional" disabled>Disabled</Button>
        </div>
      </Section>
      <Section tone="dark">
        <Heading level={2}>On dark surfaces</Heading>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <Button variant="commercial">Book a Call</Button>
          <Button variant="secondaryOnDark">Explore our work</Button>
          <TextLink href="#">Start a conversation</TextLink>
        </div>
      </Section>
    </>
  );
}
