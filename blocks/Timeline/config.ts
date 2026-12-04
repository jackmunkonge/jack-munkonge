import type { Block } from "payload";

export const TimelineBlock: Block = {
  slug: "timeline",
  interfaceName: "TimelineBlock",
  fields: [
    { name: "heading", type: "text", required: true },
    {
      name: "phases",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "duration", type: "text", required: true, admin: { description: "For example: 2 weeks" } },
        { name: "description", type: "textarea" },
      ],
    },
  ],
};
