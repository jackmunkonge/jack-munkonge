import type { Block } from "payload";

export const FaqBlock: Block = {
  slug: "faq",
  interfaceName: "FaqBlock",
  labels: { singular: "Questions", plural: "Questions" },
  fields: [
    { name: "label", type: "text", defaultValue: "Questions" },
    { name: "heading", type: "text", required: true },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "textarea", required: true },
      ],
    },
  ],
};
