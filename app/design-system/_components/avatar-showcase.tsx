import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Avatar } from "@/components/ui/avatar";

const portrait = { src: "/images/home/testimonial-avatar.webp", alt: "", width: 90, height: 90 };

export function AvatarShowcase() {
  return (
    <Section tone="surface">
      <Heading level={2} size="h3">
        Avatar
      </Heading>
      <Text className="mt-2 max-w-reading">Photo when available, initials otherwise. Sizes sm, md, lg and xl.</Text>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Avatar name="Mika R." image={portrait} size="sm" />
        <Avatar name="Mika R." image={portrait} />
        <Avatar name="Mika R." image={portrait} size="lg" />
        <Avatar name="Sample Client" />
        <Avatar name="Sample Client" size="lg" />
        <Avatar name="Sample Client" size="xl" />
      </div>
    </Section>
  );
}
