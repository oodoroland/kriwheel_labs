/**
 * Serializes structured data for an inline <script type="application/ld+json">.
 * Escapes <, > and & so no value can close the script tag or start markup
 * (Next.js JSON-LD guide); JSON parsers read the escapes back as the same characters.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}
