import type { GlobalConfig } from "payload";

export const Homepage: GlobalConfig = {
  slug: "homepage",
  fields: [
    { name: "heroStatement", type: "richText" },
    { name: "intro", type: "textarea" },
    { name: "featuredProjects", type: "relationship", relationTo: "projects", hasMany: true },
    { name: "clientsHeading", type: "text" },
    { name: "clients", type: "relationship", relationTo: "clients", hasMany: true },
  ],
};
