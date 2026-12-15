import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-hosted in Docker: .next/standalone holds the server and only the node_modules it needs.
  // Set NEXT_DEPLOYMENT_ID at build time (the Dockerfile uses the git commit) so a visitor whose
  // tab is open across a release gets a full reload instead of missing-file errors.
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // No page of ours is meant to be framed by another site (clickjacking).
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
      {
        // Files in public/ aren't fingerprinted; a replaced image or video gets a new filename
        // (see CLAUDE.md), so a week of browser caching is safe.
        source: "/:dir(images|videos)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
  images: {
    // 75 = default; 90 for product screenshots where UI text must stay crisp.
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
