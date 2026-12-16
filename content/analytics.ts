import { routes } from "./routes";

/**
 * Google Analytics. The measurement ID is public (it's in every page that loads GA), so it
 * lives here rather than in a secret. Analytics only loads on the live domain, so local and
 * test runs don't pollute the reports.
 *
 * Before running Google Ads: the banner below covers analytics only. Ads (remarketing,
 * conversion tracking) need their own consent choice and a privacy policy update.
 */
export const analytics = {
  gaMeasurementId: "G-JB7CWWPXNC",
  liveHostnames: ["kriwheel.com", "www.kriwheel.com"],
  banner: {
    label: "Cookie choice",
    text: "We use cookies to see how our site is used and make it better.",
    accept: "Accept",
    reject: "Decline",
    policyLabel: "Privacy policy",
    policyHref: routes.privacy,
  },
  settingsLabel: "Cookie settings",
} as const;
