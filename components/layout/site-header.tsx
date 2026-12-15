import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { headerActions, primaryNav } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { ServicesMenu } from "./services-menu";
import { navLinkClasses } from "./nav-styles";

/**
 * Sticky, translucent site header (spec §10). Pages may pull a dark hero
 * underneath it with a negative top margin equal to the header height.
 * Desktop nav from lg (1024px); below that, the mobile menu.
 * The proposal action stays visible from md so conversion is always one tap away.
 * Compacts as the page scrolls (motion-header-compact): shorter bar, smaller logo.
 */
export function SiteHeader() {
  return (
    <header className="surface-dark motion-header-compact sticky top-0 z-40 h-16 bg-midnight/85 backdrop-blur-md lg:h-20">
      <Container className="flex h-full items-center justify-between gap-6">
        <Logo className="motion-header-logo" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            <li>
              <ServicesMenu />
            </li>
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={navLinkClasses}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* Visibility lives on wrappers: a display class on the button would clash with its inline-flex. */}
          <div className="hidden lg:block">
            <ButtonLink href={headerActions.bookCall.href} variant="secondaryOnDark" size="sm">
              {headerActions.bookCall.label}
            </ButtonLink>
          </div>
          <div className="hidden md:block">
            <ButtonLink href={headerActions.proposal.href} size="sm">
              {headerActions.proposal.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
          <div className="lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </Container>
    </header>
  );
}
