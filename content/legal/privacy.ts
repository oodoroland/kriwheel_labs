import type { LegalDocument } from "./types";

/**
 * Privacy policy. Structure and tone from the mockup; the text describes what the site
 * actually does today: Google Analytics only with the visitor's consent (cookie banner,
 * components/analytics); the contact form, email and WhatsApp are the only ways other
 * personal data reaches us. The mockup's lines about booking,
 * proposals, newsletters and performance cookies are left out until those exist.
 *
 * DRAFT, VERIFY with a legal adviser before launch (spec §12: no invented legal commitments):
 * - Registered address and company number of Kriwheel Ltd (the "controller"), and ICO registration if needed
 * - Jurisdictions: written for UK GDPR and Nigeria's Data Protection Act 2023 (offices in both)
 * - Hosting and email providers: named generically until chosen
 * - Retention periods in "data-retention"
 * - Analytics: set GA4 data retention to 14 months (Admin > Data collection and modification >
 *   Data retention) to match "cookies"; add advertising cookies here before running Google Ads
 * Update lastUpdated whenever the text changes.
 */
export const privacyPolicy: LegalDocument = {
  metadata: {
    title: "Privacy Policy",
    description:
      "How Kriwheel Labs collects, uses and protects your information when you use our website, contact us or work with us, and the choices you have.",
  },
  hero: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    intro: "How we collect, use and protect your information when you use our website and services.",
  },
  lastUpdated: "16 December 2026",
  sections: [
    {
      id: "overview",
      title: "Overview",
      blocks: [
        {
          kind: "paragraph",
          text: "At Kriwheel Labs, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains what information we collect, how we use it, when we may share it, and the choices you have.",
        },
        {
          kind: "highlights",
          items: [
            { icon: "shield", title: "Your data, protected", text: "Encrypted connections and access limited to the people who need it." },
            { icon: "controls", title: "You’re in control", text: "You can ask to access, correct or delete your data." },
            { icon: "lock", title: "Used responsibly", text: "We only collect what we need to reply to you and do our work." },
          ],
        },
      ],
    },
    {
      id: "information-we-collect",
      title: "Information we collect",
      blocks: [
        {
          kind: "paragraph",
          text: "We collect information you give us directly, and a small amount of technical information that is recorded automatically when you visit our website.",
        },
        {
          kind: "list",
          items: [
            {
              lead: "Information you provide:",
              text: "the details you share when you send us a message through our contact form, email us or message us on WhatsApp, such as your name, email address, the topic and your message. If we work together, also the details we need to deliver the project and invoice you.",
            },
            {
              lead: "Information collected automatically:",
              text: "like most websites, our hosting provider records basic technical information when you visit, such as your IP address, browser type, the page requested and the date and time. We use it only to keep the website running and secure.",
            },
            {
              lead: "Analytics, only if you agree:",
              text: "if you accept analytics cookies, Google Analytics collects information about how you use our website, such as the pages you visit, how you arrived, your approximate location (country or city), your device and browser, and whether you contacted us. If you reject them, none of this is collected. We don’t use advertising tools or build profiles of individual visitors.",
            },
          ],
        },
      ],
    },
    {
      id: "how-we-use-your-information",
      title: "How we use your information",
      blocks: [
        {
          kind: "list",
          items: [
            { text: "To reply to your enquiry and talk through what you need." },
            { text: "To prepare proposals and deliver the work you ask us to do." },
            { text: "To keep our website running, secure and protected against misuse." },
            { text: "With your consent, to understand how visitors use our website so we can improve it." },
            { text: "To meet our legal obligations, such as keeping accounting records." },
          ],
        },
        {
          kind: "paragraph",
          text: "Under UK data protection law and Nigeria’s Data Protection Act, we rely on our legitimate interest in responding to people who contact us, on taking steps you ask for before entering into a contract, on performing a contract with you, on our legal obligations and, for analytics, on your consent, which you can withdraw at any time. We don’t sell your information, and we won’t send you marketing emails unless you ask us to.",
        },
      ],
    },
    {
      id: "sharing-your-information",
      title: "Sharing your information",
      blocks: [
        { kind: "paragraph", text: "We don’t sell or rent your personal information. We only share it when we need to:" },
        {
          kind: "list",
          items: [
            { lead: "Service providers:", text: "companies that host our website and handle our email, who process information only on our instructions." },
            { lead: "Google:", text: "if you accept analytics cookies, Google provides Google Analytics and processes that information for us. Google may process it in the United States." },
            { lead: "Professional advisers:", text: "such as accountants or lawyers, where needed." },
            { lead: "Legal reasons:", text: "when the law requires it, or to protect our rights or someone’s safety." },
          ],
        },
        {
          kind: "paragraph",
          text: "Some providers may process information outside the UK or Nigeria. When they do, we make sure appropriate safeguards are in place, as data protection law requires.",
        },
      ],
    },
    {
      id: "cookies",
      title: "Cookies and similar technologies",
      blocks: [
        {
          kind: "paragraph",
          text: "We use one optional type of cookie, for analytics, and only if you accept it in the cookie banner. Nothing is set before you choose, and rejecting is as easy as accepting.",
        },
        {
          kind: "list",
          items: [
            { lead: "_ga and _ga_<ID> (Google Analytics):", text: "tell visits apart and count returning visitors. They last up to two years, and the information they collect is kept in Google Analytics for 14 months." },
            { lead: "Your choice (stored in your browser):", text: "we remember whether you accepted or rejected analytics, so we don’t ask on every page. We ask again after 12 months." },
          ],
        },
        {
          kind: "paragraph",
          text: "You can change your choice at any time with “Cookie settings” at the bottom of every page. If you reject analytics after accepting it, we remove the analytics cookies. You can also block or delete cookies in your browser settings.",
        },
      ],
    },
    {
      id: "data-security",
      title: "Data security",
      blocks: [
        {
          kind: "paragraph",
          text: "Our website is served over an encrypted (HTTPS) connection, access to your information is limited to the people who need it to do their work, and we choose providers that take security seriously. No method of transmission or storage is completely secure, but we work to protect your information and will act promptly if anything goes wrong.",
        },
      ],
    },
    {
      id: "your-rights",
      title: "Your rights and choices",
      blocks: [
        { kind: "paragraph", text: "Depending on where you live, you have the right to:" },
        {
          kind: "list",
          items: [
            { text: "Ask for a copy of the personal information we hold about you." },
            { text: "Ask us to correct information that is wrong or incomplete." },
            { text: "Ask us to delete your information." },
            { text: "Object to or ask us to restrict how we use your information." },
            { text: "Ask us to transfer your information to you or another organisation." },
          ],
        },
        {
          kind: "paragraph",
          text: "To make a request, email us using the details below; we’ll respond within one month. If you’re unhappy with how we handle your information, you can complain to the Information Commissioner’s Office (ICO) in the UK or the Nigeria Data Protection Commission (NDPC).",
        },
      ],
    },
    {
      id: "data-retention",
      title: "Data retention",
      blocks: [
        {
          kind: "paragraph",
          text: "We keep enquiry messages for as long as we need them to reply and follow up. If we don’t go on to work together, we delete them within 24 months. If we do, we keep project and billing records for as long as the law requires, typically six years for accounting records.",
        },
      ],
    },
    {
      id: "third-party-services",
      title: "Third-party services",
      blocks: [
        {
          kind: "paragraph",
          text: "If you choose to message us on WhatsApp, WhatsApp’s own privacy policy applies to that conversation. Our website may also link to other websites; we aren’t responsible for their content or privacy practices, so please read their policies.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      blocks: [
        {
          kind: "paragraph",
          text: "We may update this policy when our services or the law change. We’ll post the new version on this page and change the “Last updated” date above. If the changes are significant, we’ll make that clear.",
        },
      ],
    },
    {
      id: "contact-us",
      title: "Contact us",
      blocks: [
        {
          kind: "paragraph",
          text: "If you have a question about this policy or want to use any of your rights, contact us. Kriwheel Labs is a trading name of Kriwheel Ltd, which is responsible for the personal information described here.",
        },
        { kind: "contact", subject: "Privacy request" },
      ],
    },
  ],
};
