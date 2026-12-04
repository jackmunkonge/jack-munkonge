import type { Block } from "payload";

export const CoverBlock: Block = {
  slug: "cover",
  interfaceName: "CoverBlock",
  fields: [
    { name: "title", type: "text", required: true },
    { name: "clientName", type: "text" },
    { name: "date", type: "date" },
  ],
};
