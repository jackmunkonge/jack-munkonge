import type { Block } from "payload";

export const OfferBlock: Block = {
  slug: "offer",
  interfaceName: "OfferBlock",
  labels: { singular: "Offer", plural: "Offers" },
  fields: [
    { name: "label", type: "text", required: true, defaultValue: "Paid trial" },
    { name: "heading", type: "text", required: true },
    { name: "text", type: "textarea" },
    { name: "price", type: "text", required: true, admin: { description: "For example: $1,500–$2,000" } },
    {
      name: "facts",
      type: "array",
      admin: { description: "Short facts beside the price, such as Effort: 40–50 hours." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "value", type: "text", required: true },
      ],
    },
    { name: "includes", type: "textarea" },
    { name: "credit", type: "text", admin: { description: "Makes the price a deposit and shows this under it. For example: Credited to your full build if you go ahead." } },
    { name: "image", type: "upload", relationTo: "media" },
  ],
};
