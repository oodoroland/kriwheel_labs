import {
  CalendarDays,
  CodeXml,
  Monitor,
  Puzzle,
  ShoppingBag,
  Smartphone,
  Users,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { TextLink } from "@/components/ui/text-link";
import { Eyebrow, Text } from "@/components/ui/text";

const useCaseIcons = {
  retail: ShoppingBag,
  services: CalendarDays,
  healthcare: Users,
  distribution: Warehouse,
  mobile: Smartphone,
  web: Monitor,
  integrations: Puzzle,
  support: CodeXml,
} satisfies Record<string, LucideIcon>;

export type UseCase = {
  icon: keyof typeof useCaseIcons;
  title: string;
  text: string;
  /** "Learn more" shows only once the page it leads to exists. */
  href?: string;
};

type UseCasesProps = {
  eyebrow: string;
  heading: string;
  useCases: readonly UseCase[];
  linkLabel: string;
};

/** Kinds of business or project a service suits: a row of four cards from xl, two from md, stacked on phones. */
export function UseCases({ eyebrow, heading, useCases, linkLabel }: UseCasesProps) {
  return (
    <Section spacing="compact">
      <Eyebrow tone="oxblood">{eyebrow}</Eyebrow>
      <Heading level={2} size="h3" className="mt-3 font-extrabold">
        {heading}
      </Heading>
      <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4 xl:gap-5">
        {useCases.map((useCase) => {
          const Icon = useCaseIcons[useCase.icon];
          return (
            <li key={useCase.title} className="motion-reveal">
              <Card className="flex h-full flex-col xl:p-6">
                <Icon aria-hidden="true" className="size-8 text-purple" strokeWidth={1.5} />
                <Heading level={3} size="h4" className="mt-4">
                  {useCase.title}
                </Heading>
                <Text className="mt-2">{useCase.text}</Text>
                {useCase.href && (
                  <TextLink href={useCase.href} className="mt-auto pt-2">
                    {linkLabel}
                    <span className="sr-only"> about {useCase.title}</span>
                  </TextLink>
                )}
              </Card>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
