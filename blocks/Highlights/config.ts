import type { Block } from "payload";

export const HighlightsBlock: Block = {
  slug: "highlights",
  interfaceName: "HighlightsBlock",
  labels: { singular: "Headline and highlights", plural: "Headlines and highlights" },
  fields: [
    { name: "label", type: "text" },
    { name: "headline", type: "text", required: true },
    {
      name: "cards",
      type: "array",
      admin: { description: "Short cards under the headline." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "figure", type: "text", required: true },
        { name: "text", type: "textarea" },
      ],
    },
  ],
};
