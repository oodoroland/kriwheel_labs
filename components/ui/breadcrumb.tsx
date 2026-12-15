import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { NavLink } from "@/content/site";

type BreadcrumbProps = {
  /** Ancestor pages, top level first. */
  trail: readonly NavLink[];
  /** The current page's name; rendered as text, not a link. */
  current: string;
  className?: string;
};

/** Page location trail. Apricot: for dark surfaces only (fails contrast on light). */
export function Breadcrumb({ trail, current, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small font-medium text-apricot">
        {trail.map((link) => (
          <li key={link.href} className="flex items-center gap-2">
            <Link href={link.href} className="underline-offset-4 hover:underline">
              {link.label}
            </Link>
            <ChevronRight aria-hidden="true" className="size-4" />
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
