import type { LegalDocument as LegalDocumentContent } from "@/content/legal/types";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { LegalBlocks } from "./legal-blocks";
import { LegalToc } from "./legal-toc";

type LegalDocumentProps = Pick<LegalDocumentContent, "lastUpdated" | "sections">;

/**
 * A legal document: table of contents beside the text from lg (above it, collapsed, on
 * smaller screens), the text in one card. Sections are anchor targets for the contents.
 */
export function LegalDocument({ lastUpdated, sections }: LegalDocumentProps) {
  return (
    <Section spacing="compact">
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-12">
        <div className="lg:sticky lg:top-24 lg:col-span-3">
          <LegalToc items={sections.map(({ id, title }) => ({ id, title }))} />
        </div>
        <article className="surface-light rounded-visual border border-border bg-surface p-6 shadow-subtle md:p-10 lg:col-span-9">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-24 not-first:mt-12">
              <Heading level={2} size="h3" id={`${section.id}-heading`}>
                {section.title}
              </Heading>
              {index === 0 && <p className="mt-2 text-small text-ink-muted">Last updated: {lastUpdated}</p>}
              <LegalBlocks blocks={section.blocks} />
            </section>
          ))}
        </article>
      </div>
    </Section>
  );
}
