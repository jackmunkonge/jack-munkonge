import type { MetadataRoute } from "next";
import { getEnv } from "@/lib/env";

/** The homepage only. Proposals are private and are never listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL("/", getEnv().NEXT_PUBLIC_SITE_URL).href }];
}
