"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { activeSectionIndex } from "@/lib/legal/active-section";
import { cn } from "@/lib/cn";

type TocItem = { id: string; title: string };

/** Where a section counts as reached: below the sticky header, with some room to read. */
const readingLine = 140;

/**
 * "On this page" navigation. From lg a sticky list beside the document that highlights
 * the section being read; below lg a collapsible list above it. Plain anchor links, so
 * it works without JS (just without the highlight).
 */
export function LegalToc({ items }: { items: readonly TocItem[] }) {
  const activeId = useActiveSection(items);
  return (
    <>
      <details className="group rounded-card border border-border bg-surface lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 font-bold text-ink [&::-webkit-details-marker]:hidden">
          On this page
          <ChevronDown aria-hidden="true" className="size-5 transition-transform duration-200 group-open:rotate-180" />
        </summary>
        <nav aria-label="On this page" className="border-t border-border px-2 py-2">
          <TocLinks items={items} activeId={activeId} />
        </nav>
      </details>

      <nav aria-labelledby="legal-toc-heading" className="hidden lg:block">
        <p id="legal-toc-heading" className="text-h4 text-ink">
          On this page
        </p>
        <div className="mt-4">
          <TocLinks items={items} activeId={activeId} />
        </div>
      </nav>
    </>
  );
}

function TocLinks({ items, activeId }: { items: readonly TocItem[]; activeId: string | undefined }) {
  return (
    <ol className="flex flex-col gap-1">
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "flex min-h-11 items-center rounded-sm px-4 py-2 text-small transition-colors duration-200",
                isActive
                  ? " bg-orchid/15 font-semibold text-purple"
                  : "border-transparent text-ink-body hover:bg-lavender hover:text-ink",
              )}
            >
              {item.title}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/** Id of the section being read, updated on scroll (once per frame) and resize. */
function useActiveSection(items: readonly TocItem[]): string | undefined {
  const [activeId, setActiveId] = useState<string | undefined>(items[0]?.id);
  const idList = items.map((item) => item.id).join(" ");

  useEffect(() => {
    const sections = idList
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const atPageEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
      const tops = sections.map((section) => section.getBoundingClientRect().top);
      setActiveId(sections[activeSectionIndex(tops, readingLine, atPageEnd)]?.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [idList]);

  return activeId;
}
