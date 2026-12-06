import type { Block, Field } from "payload";

const fields: Field[] = [
  { name: "heading", type: "text", required: true },
  {
    name: "items",
    type: "array",
    required: true,
    minRows: 1,
    fields: [
      { name: "label", type: "text", required: true, admin: { description: "For example: The problem" } },
      { name: "text", type: "textarea", required: true },
    ],
  },
];

export const SummaryListBlock: Block = { slug: "summaryList", interfaceName: "SummaryListBlock", admin: { group: "Summary" }, labels: { singular: "Summary: list", plural: "Summaries: list" }, fields };
export const SummaryColumnsBlock: Block = { slug: "summaryColumns", interfaceName: "SummaryColumnsBlock", admin: { group: "Summary" }, labels: { singular: "Summary: columns", plural: "Summaries: columns" }, fields };
