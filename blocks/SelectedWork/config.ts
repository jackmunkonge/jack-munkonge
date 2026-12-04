import type { Block } from "payload";

export const SelectedWorkBlock: Block = {
  slug: "selectedWork",
  interfaceName: "SelectedWorkBlock",
  fields: [
    { name: "heading", type: "text", required: true },
    { name: "projects", type: "relationship", relationTo: "projects", hasMany: true, required: true },
  ],
};
