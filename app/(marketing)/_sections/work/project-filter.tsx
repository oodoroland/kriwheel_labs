"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FilterCategory = { id: string; label: string };

export type FilterItem = {
  id: string;
  categoryId: string;
  /** Server-rendered card. */
  content: ReactNode;
};

type ProjectFilterProps = {
  allLabel: string;
  categories: readonly FilterCategory[];
  items: readonly FilterItem[];
  emptyMessage: string;
};

/**
 * Category toggles above a list of projects. Only the toggles and the
 * filtering run on the client; the cards arrive pre-rendered. Without JS
 * every project shows (the default "all" state).
 */
export function ProjectFilter({ allLabel, categories, items, emptyMessage }: ProjectFilterProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const visible = activeId ? items.filter((item) => item.categoryId === activeId) : items;
  const options = [{ id: null, label: allLabel }, ...categories];

  return (
    <>
      {/* Phones: one scrollable row, bleeding to the screen edge. md+: centred, wrapping. */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0 md:pb-0"
      >
        {options.map((option) => {
          const isActive = option.id === activeId;
          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveId(option.id)}
              className={cn(
                "h-11 shrink-0 rounded-button border px-6 font-body text-small font-semibold whitespace-nowrap transition duration-200 ease-standard md:min-w-40",
                isActive
                  ? "border-purple bg-purple text-white"
                  : "border-border bg-surface text-ink hover:border-orchid hover:bg-lavender",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {`${visible.length} ${visible.length === 1 ? "project" : "projects"} shown`}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-8 flex flex-col gap-6 lg:mt-10 lg:gap-8">
          {visible.map((item) => (
            <li key={item.id}>{item.content}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 text-center text-body text-ink-muted">{emptyMessage}</p>
      )}
    </>
  );
}
