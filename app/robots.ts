import type { MetadataRoute } from "next";
import { getEnv } from "@/lib/env";

// Proposals are deliberately not named here: listing them would publish their addresses. Each one carries
// its own noindex instead.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ["/", "/api/media/file/"], disallow: ["/admin", "/api/"] },
    sitemap: new URL("/sitemap.xml", getEnv().NEXT_PUBLIC_SITE_URL).href,
  };
}
