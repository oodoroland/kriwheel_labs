/** Shapes for legal documents (privacy policy, terms), rendered by components/sections/legal. */

export type LegalHighlightIcon = "shield" | "controls" | "lock" | "handshake" | "layers";

export type LegalBlock =
  | { kind: "paragraph"; text: string }
  /** Bulleted list; lead is an optional bold opening ("Information you provide:"). */
  | { kind: "list"; items: readonly { lead?: string; text: string }[] }
  /** Three key points in a tinted panel (the policy at a glance): one row from xl, stacked below. */
  | { kind: "highlights"; items: readonly { icon: LegalHighlightIcon; title: string; text: string }[] }
  /** How to reach us about this document: the contact email, with a prefilled subject. */
  | { kind: "contact"; subject: string };

export type LegalSection = {
  /** Anchor id: the table of contents links to it. */
  id: string;
  title: string;
  blocks: readonly LegalBlock[];
};

export type LegalDocument = {
  metadata: { title: string; description: string };
  hero: { eyebrow: string; title: string; intro: string };
  /** Shown under the first section's heading. Change it whenever the text changes. */
  lastUpdated: string;
  sections: readonly LegalSection[];
};
