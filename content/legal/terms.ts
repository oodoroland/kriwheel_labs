import type { LegalDocument } from "./types";

/**
 * Terms & Conditions. Structure and tone from the mockup; the text matches how we work
 * today: every engagement is set out in its own proposal or contract, which takes
 * priority over these Terms. The mockup's "Proposals and bookings" becomes "Proposals
 * and agreements" until online booking exists.
 *
 * DRAFT, VERIFY with a legal adviser before launch (spec §12: no invented legal commitments):
 * - Registered address, company number and country of registration of Kriwheel Ltd
 * - Governing law and courts (not included yet: England and Wales, Nigeria, or per contract?)
 * - Ownership of deliverables on full payment, and the reusable-components carve-out
 * - Payment wording (deposits, invoice terms) against real proposals
 * Update lastUpdated whenever the text changes.
 */
export const termsAndConditions: LegalDocument = {
  metadata: {
    title: "Terms & Conditions",
    description:
      "The terms that govern your use of the Kriwheel Labs website and our services: proposals, payments, intellectual property and how we work together.",
  },
  hero: {
    eyebrow: "Legal",
    title: "Terms & Conditions",
    intro: "The terms that govern your use of our website, services and the way we work together.",
  },
  lastUpdated: "14 December 2026",
  sections: [
    {
      id: "overview",
      title: "Overview",
      blocks: [
        {
          kind: "paragraph",
          text: "These Terms & Conditions (“Terms”) govern your use of the Kriwheel Labs website, our services and your engagement with us. Kriwheel Labs is a trading name of Kriwheel Ltd (“we”, “us”). By using our website or working with us, you agree to these Terms.",
        },
        {
          kind: "highlights",
          items: [
            { icon: "handshake", title: "Our agreement", text: "These terms set the expectations between you and Kriwheel Labs." },
            { icon: "layers", title: "Our services", text: "Covers how we deliver our work and support." },
            { icon: "shield", title: "Your use", text: "Guidelines for using our website and services fairly." },
          ],
        },
      ],
    },
    {
      id: "use-of-our-website",
      title: "Use of our website",
      blocks: [
        {
          kind: "paragraph",
          text: "You may use our website to learn about our work and services and to contact us. You agree to use it in a lawful, respectful and secure manner. We work to keep the website available and accurate, but we can’t guarantee it will always be uninterrupted or error-free, and we may change or remove content at any time.",
        },
      ],
    },
    {
      id: "our-services",
      title: "Our services",
      blocks: [
        {
          kind: "paragraph",
          text: "Kriwheel Labs designs and builds websites, online stores, custom business software and apps, and provides related integration and support services, as described on our website or in a proposal. The specific scope, deliverables, timelines and fees for each engagement are agreed in a separate proposal or contract.",
        },
        {
          kind: "paragraph",
          text: "If anything in your proposal or contract differs from these Terms, the proposal or contract applies.",
        },
      ],
    },
    {
      id: "proposals-and-agreements",
      title: "Proposals and agreements",
      blocks: [
        {
          kind: "list",
          items: [
            { lead: "Proposals:", text: "a proposal sets out what we’ll deliver, by when and for how much. It is valid for the period stated in it, and becomes binding once you accept it in writing." },
            { lead: "Your input:", text: "we rely on you for timely information, content, feedback and access to the systems we need. Delays on either side may move the timeline." },
            { lead: "Changes to scope:", text: "if you ask for something outside the agreed scope, we’ll tell you how it affects the timeline and fees before we start on it." },
          ],
        },
      ],
    },
    {
      id: "payments-and-billing",
      title: "Payments and billing",
      blocks: [
        {
          kind: "paragraph",
          text: "Fees, payment milestones and due dates are set out in your proposal or contract. Unless agreed otherwise, invoices are payable by the date shown on them. If a payment is overdue, we may pause work until it is settled, and we’ll let you know before we do.",
        },
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      blocks: [
        {
          kind: "list",
          items: [
            { lead: "Our website:", text: "the content, design and branding on this website belong to Kriwheel Labs or its licensors. You may not copy or reuse them without our permission." },
            { lead: "Your project:", text: "once you’ve paid in full, you own the work we create specifically for you, unless your proposal or contract says otherwise." },
            { lead: "Our tools:", text: "we keep ownership of the tools, code libraries and know-how we already had or use across projects, and you receive the right to use them as part of your project." },
            { lead: "Your materials:", text: "you keep ownership of the content and materials you give us, and confirm you have the right to let us use them for your project." },
          ],
        },
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      blocks: [
        { kind: "paragraph", text: "When using our website or services, you agree not to:" },
        {
          kind: "list",
          items: [
            { text: "Break any law or infringe anyone else’s rights." },
            { text: "Try to gain unauthorised access to our website, systems or data." },
            { text: "Introduce malware or interfere with the website’s security or performance." },
            { text: "Send spam or misleading messages through our contact channels." },
          ],
        },
      ],
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of liability",
      blocks: [
        {
          kind: "paragraph",
          text: "Our website is provided for general information. We aren’t liable for any loss arising from your use of it, or from relying on its content, to the extent the law allows. Our liability for services is set out in your proposal or contract.",
        },
        {
          kind: "paragraph",
          text: "Nothing in these Terms limits or excludes any liability that cannot be limited or excluded by law.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      blocks: [
        {
          kind: "paragraph",
          text: "We may update these Terms from time to time. We’ll post the new version on this page and change the “Last updated” date above. Changes don’t affect a proposal or contract you’ve already accepted.",
        },
      ],
    },
    {
      id: "contact-us",
      title: "Contact us",
      blocks: [
        { kind: "paragraph", text: "If you have a question about these Terms, contact us." },
        { kind: "contact", subject: "Terms question" },
      ],
    },
  ],
};
