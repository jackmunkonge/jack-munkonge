import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The admin and the site have separate root layouts, so unmatched addresses need their own 404 page.
  experimental: { globalNotFound: true },
  // Netlify sets NETLIFY during its build; see lib/storage.ts.
  env: process.env.NETLIFY === "true" ? { USE_NETLIFY_BLOBS: "true" } : {},
  // Read from disk while drawing a PDF, which the build cannot work out by itself.
  outputFileTracingIncludes: { "/\\[proposal\\]/document": ["./lib/pdf/fonts/*"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
