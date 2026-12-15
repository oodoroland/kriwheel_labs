"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { services } from "@/content/services";
import { routes } from "@/content/routes";
import { useDismiss } from "@/lib/hooks/use-dismiss";
import { cn } from "@/lib/cn";
import { navLinkClasses } from "./nav-styles";

/** "What we do" disclosure menu for desktop navigation. */
export function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useDismiss(rootRef, open, (reason) => {
    setOpen(false);
    if (reason === "escape") triggerRef.current?.focus();
  });

  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={navLinkClasses}
      >
        What we do
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="surface-light absolute top-full left-0 mt-2 w-96 rounded-card border border-border bg-surface p-3 shadow-floating"
      >
        <ul className="flex flex-col gap-1">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={service.href}
                onClick={close}
                className="block rounded-button p-3 transition-colors duration-200 hover:bg-lavender"
              >
                <span className="block font-semibold text-ink">{service.name}</span>
                <span className="mt-1 block text-small text-ink-muted">{service.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={routes.servicesOverview}
          onClick={close}
          className="mt-2 flex min-h-11 items-center gap-1 rounded-button px-3 text-small font-semibold text-purple hover:underline"
        >
          Explore all solutions
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </div>
  );
}
