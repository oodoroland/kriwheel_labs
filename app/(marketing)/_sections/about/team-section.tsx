import type { CSSProperties } from "react";
import Image from "next/image";
import { CirclePlay } from "lucide-react";
import type { ImageAsset } from "@/content/types";
import type { NavLink } from "@/content/site";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow, Text } from "@/components/ui/text";

type TeamMember = {
  /** Optional: a role-only card shows the role as its title. */
  name?: string;
  role: string;
  photo: ImageAsset;
};

type TeamSectionProps = {
  eyebrow: string;
  heading: string;
  intro: string;
  action: NavLink;
  members: readonly TeamMember[];
};

/**
 * The people behind the work: intro with a link beside it, then a photo card
 * per person. Four across from lg, two by two below it. Anchored at
 * #team for the hero's "Meet the Team" button.
 */
export function TeamSection({ eyebrow, heading, intro, action, members }: TeamSectionProps) {
  return (
    <Section id="team" spacing="compact" className="scroll-mt-16 lg:scroll-mt-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <Eyebrow tone="oxblood">{eyebrow}</Eyebrow>
          <Heading level={2} className="mt-3">
            {heading}
          </Heading>
          <Text size="body-lg" className="mt-3 max-w-xl">
            {intro}
          </Text>
        </div>
        <ButtonLink href={action.href} variant="secondary" className="self-start md:mt-8">
          <CirclePlay aria-hidden="true" className="size-5" />
          {action.label}
        </ButtonLink>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {members.map((member, index) => (
          <li key={member.role} className="motion-reveal" style={{ "--reveal-order": index } as CSSProperties}>
            <div className="relative aspect-6/5 overflow-clip rounded-visual shadow-subtle">
              <Image
                src={member.photo.src}
                alt={member.photo.alt}
                fill
                sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-4 px-1">
              <h3 className="text-body leading-snug font-bold text-ink sm:text-body-lg">{member.name ?? member.role}</h3>
              {member.name && <Text size="small">{member.role}</Text>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
