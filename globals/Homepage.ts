import type { GlobalConfig } from "payload";
import { CACHE_TAGS } from "../lib/cache-tags";
import { revalidatesGlobal } from "../lib/revalidate";

export const Homepage: GlobalConfig = {
  slug: "homepage",
  hooks: revalidatesGlobal(CACHE_TAGS.homepage),
  fields: [
    { name: "heroStatement", type: "richText" },
    { name: "intro", type: "textarea" },
    {
      name: "feature",
      type: "group",
      label: "Full-width image",
      admin: { description: "The wide image beneath the introduction. Left empty, it shows the first featured project's cover." },
      fields: [
        { name: "image", type: "upload", relationTo: "media" },
        { name: "caption", type: "text" },
        { name: "detail", type: "text", admin: { description: "Shown at the right of the caption, such as a year." } },
      ],
    },
    { name: "featuredProjects", type: "relationship", relationTo: "projects", hasMany: true },
    { name: "clientsHeading", type: "text" },
    { name: "clients", type: "relationship", relationTo: "clients", hasMany: true },
  ],
};
