import type { Block } from "payload";

/** The doubts a client is likely to have, answered, then what to check whoever builds it. */
export const ObjectionsBlock: Block = {
  slug: "objections",
  interfaceName: "ObjectionsBlock",
  labels: { singular: "Objections and checklist", plural: "Objections and checklists" },
  fields: [
    { name: "label", type: "text" },
    { name: "heading", type: "text", required: true },
    {
      name: "objections",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "quote", type: "text", required: true, admin: { description: "The doubt in the client's words, with its quotation marks." } },
        { name: "answer", type: "textarea", required: true },
      ],
    },
    { name: "checksLabel", type: "text", admin: { description: "A line above the checklist." } },
    {
      name: "checks",
      type: "array",
      admin: { description: "Numbered cards under the answers." },
      fields: [
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea" },
      ],
    },
  ],
};
