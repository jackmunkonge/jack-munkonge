import type { GlobalConfig } from "payload";
import { CACHE_TAGS } from "../lib/cache-tags";
import { revalidatesGlobal } from "../lib/revalidate";

export const Homepage: GlobalConfig = {
  slug: "homepage",
  hooks: revalidatesGlobal(CACHE_TAGS.homepage),
  fields: [
    { name: "heroStatement", type: "richText" },
    { name: "intro", type: "textarea" },
    { name: "featuredProjects", type: "relationship", relationTo: "projects", hasMany: true },
    { name: "clientsHeading", type: "text" },
    { name: "clients", type: "relationship", relationTo: "clients", hasMany: true },
  ],
};
