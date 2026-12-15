import type { ImageAsset } from "./types";

export type Client = { name: string; logo: ImageAsset };

/**
 * VERIFY before launch (spec §12): only list clients with permission to show their logo.
 * Logos are low-res crops from the homepage mockup (background made transparent); replace with SVG originals.
 */
export const clients: Client[] = [
  { name: "Deski", logo: { src: "/images/clients/deski-logo.webp", alt: "Deski", width: 192, height: 68 } },
  { name: "Wig Studio", logo: { src: "/images/clients/wig-studio-logo.webp", alt: "Wig Studio", width: 196, height: 68 } },
  { name: "TressWell", logo: { src: "/images/clients/tresswell-logo.webp", alt: "TressWell", width: 184, height: 68 } },
  { name: "Haus & Co.", logo: { src: "/images/clients/haus-and-co-logo.webp", alt: "Haus & Co.", width: 256, height: 68 } },
];

export function getClient(name: string): Client {
  const client = clients.find((item) => item.name === name);
  if (!client) throw new Error(`Unknown client: ${name}`);
  return client;
}
