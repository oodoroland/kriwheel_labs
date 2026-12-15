/** Every internal URL lives here so links stay consistent when routes change. */
export const routes = {
  home: "/",
  whatWeDo: "/what-we-do",
  work: "/work",
  about: "/about",
  insights: "/insights",
  /**
   * TEMPORARY: the booking and proposal pages aren't built yet, so both open the Contact
   * form. When each page is built, restore "/book-a-call" / "/get-a-proposal" here and add
   * it to app/sitemap.ts. (Also re-add the Book a Call action in content/pages/contact.ts.)
   */
  bookCall: "/contact#message",
  proposal: "/contact#message",
  contact: "/contact",
  /** TEMPORARY: no /what-we-do overview page yet; "What we do" links go to the homepage's services section. */
  servicesOverview: "/#services",
  privacy: "/privacy",
  terms: "/terms",
  cookies: "/cookies",
} as const;
