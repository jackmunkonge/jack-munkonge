import type { Block, Field } from "payload";

const fields: Field[] = [
  { name: "lead", type: "textarea", required: true },
  { name: "beforeLabel", type: "text", defaultValue: "Before" },
  { name: "afterLabel", type: "text", defaultValue: "After" },
  {
    name: "rows",
    type: "array",
    required: true,
    minRows: 1,
    fields: [
      { name: "topic", type: "text", required: true, admin: { description: "Names the row in the table." } },
      { name: "before", type: "textarea", required: true },
      { name: "after", type: "textarea", required: true },
    ],
  },
  { name: "excludedLabel", type: "text", defaultValue: "Not in v1" },
  { name: "excluded", type: "array", fields: [{ name: "text", type: "text", required: true }] },
];

export const ComparisonPanelsBlock: Block = {
  slug: "comparisonPanels",
  interfaceName: "ComparisonPanelsBlock",
  labels: { singular: "Before and after: panels", plural: "Before and after: panels" },
  admin: { group: "Before and after" },
  fields,
};
export const ComparisonTableBlock: Block = {
  slug: "comparisonTable",
  interfaceName: "ComparisonTableBlock",
  labels: { singular: "Before and after: table", plural: "Before and after: table" },
  admin: { group: "Before and after" },
  fields,
};
