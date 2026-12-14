import Link from "next/link";
import { Handshake, Layers, Lock, Mail, ShieldCheck, SlidersHorizontal, type LucideIcon } from "lucide-react";
import type { LegalBlock, LegalHighlightIcon } from "@/content/legal/types";
import { contactDetails } from "@/content/site";
import { routes } from "@/content/routes";
import { Text } from "@/components/ui/text";

const highlightIcons: Record<LegalHighlightIcon, LucideIcon> = {
  shield: ShieldCheck,
  controls: SlidersHorizontal,
  lock: Lock,
  handshake: Handshake,
  layers: Layers,
};

/** Reading width for running text; the highlights panel spans the card. */
const proseWidth = "max-w-3xl";

/** The content of one legal section, block by block. */
export function LegalBlocks({ blocks }: { blocks: readonly LegalBlock[] }) {
  return (
    <div className="mt-4 flex flex-col gap-5">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case "paragraph":
      return <Text className={proseWidth}>{block.text}</Text>;
    case "list":
      return (
        <ul className={`flex flex-col gap-3 ${proseWidth}`}>
          {block.items.map((item) => (
            <li key={item.text} className="flex gap-4 text-body text-ink-body">
              <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-purple" />
              <span>
                {item.lead && <strong className="font-semibold text-ink">{item.lead}</strong>} {item.text}
              </span>
            </li>
          ))}
        </ul>
      );
    case "highlights":
      return (
        <ul className="grid gap-5 rounded-card bg-lavender p-5 md:p-6 xl:grid-cols-3 xl:gap-0">
          {block.items.map((item) => {
            const Icon = highlightIcons[item.icon];
            return (
              <li key={item.title} className="flex gap-4 xl:border-purple/15 xl:px-5 xl:first:pl-0 xl:last:pr-0 xl:not-first:border-l">
                <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-card bg-surface text-purple">
                  <Icon className="size-6" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block font-bold text-ink">{item.title}</span>
                  <span className="mt-1 block text-small text-ink-body">{item.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
      );
    case "contact": {
      const { email } = contactDetails;
      return (
        <div className={`flex flex-col gap-3 ${proseWidth}`}>
          <p className="flex items-center gap-3 text-body text-ink-body">
            <Mail aria-hidden="true" className="size-5 shrink-0 text-purple" />
            <span>
              Email:{" "}
              <a
                href={`mailto:${email}?subject=${encodeURIComponent(block.subject)}`}
                className="font-semibold text-purple underline underline-offset-4 hover:no-underline"
              >
                {email}
              </a>
            </span>
          </p>
          <Text>
            Or send us a message through our{" "}
            <Link href={routes.contact} className="font-semibold text-purple underline underline-offset-4 hover:no-underline">
              contact page
            </Link>
            .
          </Text>
        </div>
      );
    }
  }
}
