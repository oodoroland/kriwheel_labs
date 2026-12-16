/**
 * The visitor's analytics choice, kept in localStorage. Storing the choice itself is
 * strictly necessary (it's how we remember a "no"), so it needs no consent. A choice is
 * asked for again after 12 months, as the UK regulator (ICO) expects consent to be refreshed.
 */
export type AnalyticsConsent = "granted" | "denied";

export const consentStorageKey = "kriwheel-consent";
const maxAgeMs = 365 * 24 * 60 * 60 * 1000;

type StoredConsent = { analytics: AnalyticsConsent; savedAt: number };

/** The stored choice, or null when there is none, it's unreadable, or it has expired. */
export function parseConsent(raw: string | null, now: number): AnalyticsConsent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<StoredConsent>;
    if (value.analytics !== "granted" && value.analytics !== "denied") return null;
    if (typeof value.savedAt !== "number" || now - value.savedAt > maxAgeMs || value.savedAt > now) return null;
    return value.analytics;
  } catch {
    return null;
  }
}

export function serializeConsent(analytics: AnalyticsConsent, now: number): string {
  return JSON.stringify({ analytics, savedAt: now } satisfies StoredConsent);
}

const changeEvent = "kriwheel:consent-change";
/** Holds the choice when storage is blocked (private mode, strict settings), for this page view. */
let fallbackRaw: string | null = null;

/** The current choice, or "none" (ask). A plain string, so it can be a useSyncExternalStore snapshot. */
export function readConsent(): AnalyticsConsent | "none" {
  let raw = fallbackRaw;
  try {
    raw = window.localStorage.getItem(consentStorageKey) ?? fallbackRaw;
  } catch {
    // Storage blocked: use this page view's choice, if any.
  }
  return parseConsent(raw, Date.now()) ?? "none";
}

export function saveConsent(analytics: AnalyticsConsent): void {
  fallbackRaw = serializeConsent(analytics, Date.now());
  try {
    window.localStorage.setItem(consentStorageKey, fallbackRaw);
  } catch {
    // Storage blocked: fallbackRaw keeps the choice for this page view.
  }
  window.dispatchEvent(new Event(changeEvent));
}

/** Calls back when the choice changes here or in another tab. */
export function subscribeConsent(callback: () => void): () => void {
  window.addEventListener(changeEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(changeEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

/** Fired by "Cookie settings" in the footer to reopen the banner. */
export const openConsentEvent = "kriwheel:open-consent";
