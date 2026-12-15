import type { LegalDocument } from "./types";

/**
 * Privacy policy. Structure and tone from the mockup; the text describes what the site
 * actually does today: no cookies, analytics or trackers; the contact form, email and
 * WhatsApp are the only ways personal data reaches us. The mockup's lines about booking,
 * proposals, newsletters and performance cookies are left out until those exist.
 *
 * DRAFT, VERIFY with a legal adviser before launch (spec §12: no invented legal commitments):
 * - Registered address and company number of Kriwheel Ltd (the "controller"), and ICO registration if needed
 * - Jurisdictions: written for UK GDPR and Nigeria's Data Protection Act 2023 (offices in both)
 * - Hosting and email providers: named generically until chosen
 * - Retention periods in "data-retention"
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
  lastUpdated: "14 December 2026",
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
              lead: "What we don’t collect:",
              text: "we don’t use analytics, advertising or tracking tools on our website, and we don’t build profiles of visitors.",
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
            { text: "To meet our legal obligations, such as keeping accounting records." },
          ],
        },
        {
          kind: "paragraph",
          text: "Under UK data protection law and Nigeria’s Data Protection Act, we rely on our legitimate interest in responding to people who contact us, on taking steps you ask for before entering into a contract, on performing a contract with you, and on our legal obligations. We don’t sell your information, and we won’t send you marketing emails unless you ask us to.",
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
          text: "Our website doesn’t use cookies or similar technologies for analytics, advertising or tracking. If we add any non-essential cookies in future, we’ll ask for your consent first and update this policy.",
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
