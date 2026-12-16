"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { analytics } from "@/content/analytics";
import {
  openConsentEvent,
  readConsent,
  saveConsent,
  subscribeConsent,
  type AnalyticsConsent,
} from "@/lib/analytics/consent";
import { initGtag, revokeGtag, trackEvent } from "@/lib/analytics/gtag";
import { Button } from "@/components/ui/button";

const pending = "pending"; // server render and hydration: the browser's choice isn't known yet
const noSubscribe = () => () => {};
const isLiveHost = () => (analytics.liveHostnames as readonly string[]).includes(window.location.hostname);

/**
 * Cookie banner and Google Analytics loader, mounted once in the root layout.
 * GA's script is only added after the visitor accepts, and only on the live domain.
 * Reject and Accept carry equal weight (ICO guidance). "Cookie settings" in the footer
 * reopens the banner.
 */
export function ConsentManager() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => pending);
  const isLive = useSyncExternalStore(noSubscribe, isLiveHost, () => false);
  const [reopened, setReopened] = useState(false);

  const bannerOpen = consent === "none" || (consent !== pending && reopened);
  const analyticsOn = isLive && consent === "granted";

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(openConsentEvent, reopen);
    return () => window.removeEventListener(openConsentEvent, reopen);
  }, []);

  useEffect(() => {
    if (!analyticsOn) return;
    initGtag(analytics.gaMeasurementId);
    // Count email and WhatsApp clicks as contact leads.
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element | null)?.closest?.("a[href]")?.getAttribute("href") ?? "";
      if (href.startsWith("mailto:")) trackEvent("contact_click", { method: "email" });
      else if (href.startsWith("https://wa.me/")) trackEvent("contact_click", { method: "whatsapp" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [analyticsOn]);

  function choose(choice: AnalyticsConsent) {
    if (choice === "denied" && isLive) revokeGtag();
    saveConsent(choice);
    setReopened(false);
  }

  const { banner } = analytics;

  return (
    <>
      {analyticsOn && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${analytics.gaMeasurementId}`}
          strategy="afterInteractive"
        />
      )}
      {bannerOpen && (
        <section
          aria-label={banner.label}
          className="fixed inset-x-3 bottom-3 z-50 flex flex-col gap-3 rounded-card border border-border bg-white p-4 shadow-subtle sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-xl sm:flex-row sm:items-center sm:gap-5"
        >
          <p className="text-small text-ink-body">
            {banner.text}{" "}
            <Link href={banner.policyHref} className="text-purple underline underline-offset-4">
              {banner.policyLabel}
            </Link>
          </p>
          <div className="flex shrink-0 justify-end gap-2">
            <Button type="button" variant="secondary" size="xs" onClick={() => choose("denied")}>
              {banner.reject}
            </Button>
            <Button type="button" variant="functional" size="xs" onClick={() => choose("granted")}>
              {banner.accept}
            </Button>
          </div>
        </section>
      )}
    </>
  );
}
