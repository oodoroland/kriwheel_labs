import {
  CalendarDays,
  Headphones,
  Layers,
  MessagesSquare,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { FaqIcon, FaqItem } from "@/content/faq";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { TextLink } from "@/components/ui/text-link";

const faqIcons = {
  solutions: MessagesSquare,
  process: Layers,
  timeline: CalendarDays,
  size: Users,
  support: RefreshCw,
  start: Rocket,
} satisfies Record<FaqIcon, LucideIcon>;

const highlightIcons = { process: Zap, costs: ShieldCheck, support: Headphones } satisfies Record<string, LucideIcon>;

type Highlight = { icon: keyof typeof highlightIcons; label: string };

type FaqProps = {
  label: string;
  /** Lines of the heading, each on its own line. */
  heading: readonly string[];
  text: string;
  highlights: readonly Highlight[];
  faqs: FaqItem[];
};

/** Intro and reassurance points beside an accordion of questions (first one open). */
export function Faq({ label, heading, text, highlights, faqs }: FaqProps) {
  return (
    <Section tone="canvas" className="relative overflow-hidden">
      {/* Warm tint and soft light at the edges (spec §8 signature curves, subtle on light surfaces). */}
      <span aria-hidden="true" className="absolute inset-0 bg-peach/20" />
      <span aria-hidden="true" className="absolute -top-32 left-1/4 h-64 w-xl rounded-full bg-orchid/30 blur-3xl" />
      <span aria-hidden="true" className="absolute -right-24 -bottom-32 h-72 w-lg rounded-full bg-apricot/45 blur-3xl" />

      <div className="relative grid gap-10 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <p className="inline-block rounded-full bg-orchid/15 px-4 py-1.5 text-small font-semibold text-purple">
            {label}
          </p>
          <Heading level={2} size="h1" className="mt-5 font-serif font-bold text-midnight italic">
            {heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </Heading>
          <Text size="body-lg" tone="muted" className="mt-5 max-w-md">
            {text}
          </Text>
          <ul className="mt-8 flex flex-col gap-3">
            {highlights.map((highlight) => {
              const Icon = highlightIcons[highlight.icon];
              return (
                <li key={highlight.label} className="flex items-center gap-4 font-semibold text-midnight">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-peach/60 text-purple">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  {highlight.label}
                </li>
              );
            })}
          </ul>
        </div>

        <Accordion className="lg:col-span-3">
          {faqs.map((faq, index) => {
            const Icon = faqIcons[faq.icon];
            return (
              <AccordionItem
                key={faq.question}
                name="home-faq"
                defaultOpen={index === 0}
                title={faq.question}
                icon={<Icon className="size-6" strokeWidth={1.75} />}
              >
                <p>{faq.answer}</p>
                {faq.action && (
                  <TextLink href={faq.action.href} className="mt-3">
                    {faq.action.label}
                  </TextLink>
                )}
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </Section>
  );
}
