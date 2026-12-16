/**
 * Google Analytics 4 (gtag.js) in "basic" consent mode: nothing from Google loads until the
 * visitor accepts, so no cookies and no requests before consent (UK PECR). Consent mode
 * signals are still sent, so Google Ads can use the data later.
 */
type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/** Queue the consent state and config; gtag.js reads the queue when it loads. */
export function initGtag(measurementId: string): void {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
}

/** After a "no": stop analytics cookies and remove the ones already set. */
export function revokeGtag(): void {
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  const domain = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const scope of ["", `; domain=${domain}`, `; domain=.${domain}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/${scope}`;
    }
  }
}

/** Send an event; does nothing unless the visitor accepted analytics. */
export function trackEvent(name: string, params?: Record<string, string | number>): void {
  window.gtag?.("event", name, params);
}
