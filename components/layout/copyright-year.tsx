import { cacheLife } from "next/cache";

/**
 * Current year, cached so the page can still be prerendered under
 * Cache Components (reading the time directly would make it dynamic).
 */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
