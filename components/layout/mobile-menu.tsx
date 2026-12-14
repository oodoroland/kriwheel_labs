"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { services } from "@/content/services";
import { headerActions, primaryNav } from "@/content/site";
import { routes } from "@/content/routes";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "./logo";

const itemClasses =
  "flex min-h-12 w-full items-center border-b border-white/10 text-body-lg font-medium text-white";

/**
 * Full-screen navigation for small screens. Uses a native modal <dialog>,
 * which provides focus trapping, Escape to close and focus return.
 */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex size-11 items-center justify-center rounded-button text-white hover:bg-white/10"
      >
        <Menu aria-hidden="true" className="size-6" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="surface-dark m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-midnight p-0"
      >
        <div className="flex h-16 items-center justify-between px-5 md:px-8">
          <Logo />
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="inline-flex size-11 items-center justify-center rounded-button text-white hover:bg-white/10"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>

        <nav aria-label="Main" className="px-5 pt-4 pb-10 md:px-8">
          <p className="text-eyebrow text-peach uppercase">What we do</p>
          <ul className="mt-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={service.href} onClick={close} className={itemClasses}>
                  {service.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={routes.servicesOverview} onClick={close} className={itemClasses}>
                Explore all solutions
              </Link>
            </li>
          </ul>

          <ul className="mt-6">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} className={itemClasses}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3">
            <ButtonLink href={headerActions.proposal.href} onClick={close} fullWidth>
              {headerActions.proposal.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <ButtonLink
              href={headerActions.bookCall.href}
              onClick={close}
              variant="secondaryOnDark"
              fullWidth
            >
              {headerActions.bookCall.label}
            </ButtonLink>
          </div>
        </nav>
      </dialog>
    </>
  );
}
