import type { Block } from "payload";

export const ProblemBlock: Block = {
  slug: "problem",
  interfaceName: "ProblemBlock",
  labels: { singular: "Problem / Their words", plural: "Problems / Their words" },
  fields: [
    { name: "quote", type: "textarea", required: true },
    { name: "attribution", type: "text" },
    {
      name: "points",
      type: "array",
      admin: { description: "Shown as cards under the quote." },
      fields: [
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea" },
      ],
    },
  ],
};
