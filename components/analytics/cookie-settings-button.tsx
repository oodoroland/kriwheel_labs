"use client";

import { analytics } from "@/content/analytics";
import { openConsentEvent } from "@/lib/analytics/consent";

/** Reopens the cookie banner so a visitor can change their choice at any time. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(openConsentEvent))}>
      {analytics.settingsLabel}
    </button>
  );
}
