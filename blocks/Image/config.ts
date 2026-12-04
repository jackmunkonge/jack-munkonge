import type { Block } from "payload";

export const ImageBlock: Block = {
  slug: "image",
  interfaceName: "ImageBlock",
  labels: { singular: "Image / Full-bleed", plural: "Images / Full-bleed" },
  fields: [
    { name: "media", type: "upload", relationTo: "media", required: true },
    { name: "caption", type: "text" },
  ],
};
