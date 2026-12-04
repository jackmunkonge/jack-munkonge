import type { CollectionConfig } from "payload";
import { CACHE_TAGS } from "../lib/cache-tags";
import { revalidates } from "../lib/revalidate";
import { checkSlugFormat } from "../lib/slug";
import { checkWebUrl } from "../lib/url";

export const Projects: CollectionConfig = {
  slug: "projects",
  admin: { useAsTitle: "title", defaultColumns: ["title", "client", "year", "featured", "order"] },
  defaultSort: "order",
  hooks: revalidates(CACHE_TAGS.homepage),
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      validate: checkSlugFormat,
      admin: { position: "sidebar" },
    },
    { name: "client", type: "relationship", relationTo: "clients" },
    { name: "year", type: "number", min: 1990, max: 2100 },
    { name: "role", type: "text" },
    { name: "disciplines", type: "text", hasMany: true },
    { name: "summary", type: "textarea" },
    { name: "cover", type: "upload", relationTo: "media" },
    { name: "gallery", type: "upload", relationTo: "media", hasMany: true },
    { name: "externalUrl", type: "text", validate: checkWebUrl },
    { name: "featured", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
  ],
};
