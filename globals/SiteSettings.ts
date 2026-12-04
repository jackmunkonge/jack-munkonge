import type { GlobalConfig } from "payload";
import { CACHE_TAGS } from "../lib/cache-tags";
import { revalidatesGlobal } from "../lib/revalidate";
import { checkWebUrl } from "../lib/url";

export const SiteSettings: GlobalConfig = {
  slug: "siteSettings",
  hooks: revalidatesGlobal(CACHE_TAGS.settings),
  fields: [
    { name: "name", type: "text", required: true },
    { name: "tagline", type: "text" },
    { name: "bio", type: "textarea" },
    { name: "email", type: "email", required: true, defaultValue: "contact@jackmunkonge.com" },
    { name: "linkedinUrl", type: "text", validate: checkWebUrl },
    { name: "githubUrl", type: "text", validate: checkWebUrl },
    { name: "defaultOgImage", type: "upload", relationTo: "media" },
  ],
};
