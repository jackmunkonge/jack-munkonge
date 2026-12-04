import type { CollectionConfig } from "payload";
import { CACHE_TAGS } from "../lib/cache-tags";
import { revalidates } from "../lib/revalidate";
import { checkWebUrl } from "../lib/url";

export const Clients: CollectionConfig = {
  slug: "clients",
  admin: { useAsTitle: "name", defaultColumns: ["name", "sector", "featured", "order"] },
  defaultSort: "order",
  hooks: revalidates(CACHE_TAGS.homepage),
  fields: [
    { name: "name", type: "text", required: true },
    { name: "logo", type: "upload", relationTo: "media" },
    { name: "url", type: "text", validate: checkWebUrl },
    { name: "sector", type: "text" },
    { name: "featured", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
  ],
};
