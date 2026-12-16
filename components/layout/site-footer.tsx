import Link from "next/link";
import { footer } from "@/content/footer";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";
import { SocialIcon } from "./social-icons";
import { CopyrightYear } from "./copyright-year";
import { CookieSettingsButton } from "@/components/analytics/cookie-settings-button";

const linkClasses = "text-small text-(color:--body-color) transition-colors duration-200 hover:text-white";

export function SiteFooter() {
  return (
    <footer className="surface-dark bg-midnight">
      <Container className="pt-14 pb-8 md:pt-16 lg:pt-20 lg:pb-10">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:gap-x-12 lg:grid-cols-[1.6fr_1fr_1fr_auto] lg:gap-x-16">
          {/* Phones: brand and social span the row; the two link columns sit side by side. */}
          <div className="col-span-2 sm:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-body text-(color:--body-color)">{footer.tagline}</p>
          </div>

          {footer.columns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <p className="text-small font-semibold text-white">{column.heading}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkClasses}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 sm:col-span-1">
            <p className="text-small font-semibold text-white">Follow us</p>
            <ul className="mt-4 flex gap-3">
              {footer.social.map((item) => (
                <li key={item.network}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/10"
                  >
                    <SocialIcon network={item.network} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-8 md:mt-16 md:flex-row md:items-center md:justify-between">
          <p className="text-small text-(color:--body-color)">
            © <CopyrightYear /> {site.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {footer.legal.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={linkClasses}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className={`${linkClasses} cursor-pointer`} />
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
