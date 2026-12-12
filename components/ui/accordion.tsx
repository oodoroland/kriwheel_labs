import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

type AccordionProps = { children: ReactNode; className?: string };

/** Vertical stack of AccordionItems. */
export function Accordion({ children, className }: AccordionProps) {
  return <div className={cn("flex flex-col gap-3", className)}>{children}</div>;
}

type AccordionItemProps = {
  title: ReactNode;
  children: ReactNode;
  /** Decorative icon before the title. */
  icon?: ReactNode;
  /** Items sharing a name form a group where only one is open at a time. */
  name?: string;
  defaultOpen?: boolean;
};

/**
 * Disclosure built on native <details>/<summary>: keyboard and screen-reader support
 * with no client JS. Height animates where supported (motion-disclosure in motion.css).
 */
export function AccordionItem({ title, children, icon, name, defaultOpen = false }: AccordionItemProps) {
  return (
    <details
      name={name}
      open={defaultOpen}
      className="motion-disclosure group surface-light rounded-card border border-border bg-surface shadow-subtle transition-colors duration-200 open:border-orchid/30 open:bg-orchid/10"
    >
      <summary className="flex cursor-pointer items-center gap-4 rounded-card px-5 py-4 md:px-6 md:py-5">
        {icon && (
          <span aria-hidden="true" className="shrink-0 text-purple">
            {icon}
          </span>
        )}
        <span className="flex-1 text-body-lg font-semibold text-midnight">{title}</span>
        <ChevronDown
          aria-hidden="true"
          className="size-5 shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      {/* From md the answer lines up with the title (padding + icon + gap); full width on phones. */}
      <div className={cn("px-5 pb-5 text-ink-body md:px-6 md:pb-6", icon ? "md:pl-16" : undefined)}>{children}</div>
    </details>
  );
}
