import { Layers, Target, Users, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow, Text } from "@/components/ui/text";

const reasonIcons = { target: Target, layers: Layers, users: Users } satisfies Record<string, LucideIcon>;

type Reason = { icon: keyof typeof reasonIcons; title: string; text: string };

type WhyChooseUsProps = {
  eyebrow: string;
  heading: string;
  /** Word(s) after the heading, underlined with the apricot brush stroke. */
  headingAccent: string;
  reasons: readonly Reason[];
};

export function WhyChooseUs({ eyebrow, heading, headingAccent, reasons }: WhyChooseUsProps) {
  return (
    <Section tone="dark" spacing="compact">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        <div className="md:col-span-2 lg:col-span-1 lg:pr-10">
          <Eyebrow tone="accent">{eyebrow}</Eyebrow>
          <Heading level={2} className="mt-3">
            {heading}{" "}
            <span className="relative inline-block">
              {headingAccent}
              <BrushUnderline />
            </span>
          </Heading>
        </div>
        {reasons.map((reason) => {
          const Icon = reasonIcons[reason.icon];
          return (
            <div key={reason.title} className="lg:border-l lg:border-white/15 lg:px-10">
              <Icon aria-hidden="true" className="size-9 text-apricot" strokeWidth={1.5} />
              <Heading level={3} size="h4" className="mt-3">
                {reason.title}
              </Heading>
              <Text className="mt-2">{reason.text}</Text>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function BrushUnderline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
      className="absolute -bottom-3 left-0 h-3 w-[55%] text-apricot"
    >
      <path d="M3 8 C 50 2, 120 2, 197 6" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
