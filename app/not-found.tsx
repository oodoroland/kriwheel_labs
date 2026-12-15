import type { Metadata } from "next";
import Image from "next/image";
import { BriefcaseBusiness, House } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { notFoundPage as content } from "@/content/pages/not-found";

// No canonical: Next.js already marks this page noindex.
export const metadata: Metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
};

/**
 * 404 for unknown URLs and notFound() calls. It renders under the root layout only, so it
 * brings its own header and footer. From lg the signpost scene fills the section (at its
 * 16:9 shape, up to the screen height) behind the text; below lg it sits under the buttons.
 */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="surface-light relative overflow-clip bg-linear-to-r from-canvas to-lavender lg:flex lg:aspect-16/9 lg:max-h-screen lg:w-full lg:items-center">
          {/* Full-width wrapper: in the lg flex row the Container would shrink to its content. */}
          <div className="relative z-10 w-full">
            <Container className="py-12 md:py-16 lg:py-20">
              <p className="inline-block rounded-sm bg-orchid/20 px-3 py-1 text-small font-semibold text-ink">
                {content.eyebrow}
              </p>
              <Heading
                level={1}
                className="mt-4 max-w-xl lg:max-w-md xl:max-w-xl"
              >
                {content.title}
              </Heading>
              <Text
                size="body-lg"
                className="mt-4 max-w-xl lg:max-w-md xl:max-w-lg"
              >
                {content.intro}
              </Text>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={content.primaryAction.href}
                  variant="functional"
                  size="lg"
                >
                  <House aria-hidden="true" className="size-5" />
                  {content.primaryAction.label}
                </ButtonLink>
                <ButtonLink
                  href={content.secondaryAction.href}
                  variant="secondary"
                  size="lg"
                >
                  <BriefcaseBusiness aria-hidden="true" className="size-5" />
                  {content.secondaryAction.label}
                </ButtonLink>
              </div>
            </Container>
          </div>
          <div className="relative aspect-4/3 sm:aspect-16/9 lg:absolute lg:inset-0 lg:aspect-auto">
            <Image
              src="/images/not-found/signpost.webp"
              alt=""
              fill
              priority
              quality={90}
              sizes="100vw"
              className="object-cover object-right"
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
