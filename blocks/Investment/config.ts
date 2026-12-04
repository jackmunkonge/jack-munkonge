import type { Block } from "payload";

export const InvestmentBlock: Block = {
  slug: "investment",
  interfaceName: "InvestmentBlock",
  fields: [
    { name: "heading", type: "text", required: true },
    { name: "currency", type: "select", required: true, defaultValue: "GBP", options: ["GBP", "USD", "EUR"] },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "The total is added up from these lines." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "description", type: "text" },
        { name: "amount", type: "number", required: true, min: 0 },
      ],
    },
    { name: "note", type: "textarea" },
  ],
};
