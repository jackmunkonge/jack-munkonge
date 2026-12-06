import type { Block } from "payload";

export const PricingBlock: Block = {
  slug: "pricing",
  interfaceName: "PricingBlock",
  labels: { singular: "Pricing options", plural: "Pricing options" },
  fields: [
    { name: "heading", type: "text", required: true },
    {
      name: "options",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "Each option is a card. Prices are text, so ranges and monthly fees fit." },
      fields: [
        { name: "name", type: "text", required: true },
        { name: "price", type: "text", required: true },
        { name: "description", type: "textarea" },
        { name: "featured", type: "checkbox", admin: { description: "Highlights this card in the accent colour." } },
      ],
    },
    { name: "paymentHeading", type: "text", defaultValue: "How you pay" },
    { name: "paymentNote", type: "textarea" },
  ],
};
