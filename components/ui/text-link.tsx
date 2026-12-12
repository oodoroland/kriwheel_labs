import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type TextLinkProps = { href: string; children: ReactNode; className?: string };

/**
 * Inline call to action: underlined label with an arrow (e.g. "Explore all solutions →").
 * Colour follows the surface, so it works on light and dark sections. Keeps the 44px
 * touch target (spec §5).
 */
export function TextLink({ href, children, className }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-1 font-semibold text-(color:--heading-color)",
        className,
      )}
    >
      <span className="border-b border-current pb-0.5 transition-colors duration-200 group-hover:border-transparent">
        {children}
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-5 transition-transform duration-200 ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
