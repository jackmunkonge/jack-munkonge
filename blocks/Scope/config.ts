import type { Block } from "payload";

export const ScopeBlock: Block = {
  slug: "scope",
  interfaceName: "ScopeBlock",
  fields: [
    { name: "label", type: "text", defaultValue: "Scope and timeline" },
    { name: "heading", type: "text", required: true },
    { name: "note", type: "text", admin: { description: "For example: Built on Shopify." } },
    { name: "includedLabel", type: "text", defaultValue: "Included" },
    { name: "included", type: "array", fields: [{ name: "text", type: "text", required: true }] },
    { name: "safeguardsLabel", type: "text", defaultValue: "How this is structured" },
    {
      name: "safeguards",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea" },
      ],
    },
  ],
};
