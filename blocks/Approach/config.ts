import type { Block } from "payload";

export const ApproachBlock: Block = {
  slug: "approach",
  interfaceName: "ApproachBlock",
  fields: [
    { name: "heading", type: "text", required: true },
    {
      name: "steps",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea" },
      ],
    },
  ],
};
