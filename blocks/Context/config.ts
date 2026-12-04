import type { Block } from "payload";

export const ContextBlock: Block = {
  slug: "context",
  interfaceName: "ContextBlock",
  labels: { singular: "Context / Problem", plural: "Context / Problem" },
  fields: [
    { name: "label", type: "text", defaultValue: "Context" },
    { name: "heading", type: "text", required: true },
    { name: "body", type: "richText", required: true },
  ],
};
