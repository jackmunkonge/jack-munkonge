import type { Block, Field } from "payload";

const fields: Field[] = [
  { name: "heading", type: "text", required: true },
  {
    name: "items",
    type: "array",
    required: true,
    minRows: 1,
    admin: { description: "Each picture opens full screen when a visitor clicks it." },
    fields: [
      { name: "image", type: "upload", relationTo: "media", required: true },
      { name: "title", type: "text", required: true },
      { name: "text", type: "textarea" },
    ],
  },
  { name: "note", type: "text", admin: { description: "A small note under the pictures." } },
];

export const GalleryFeatureBlock: Block = {
  slug: "galleryFeature",
  interfaceName: "GalleryFeatureBlock",
  labels: { singular: "Screens: feature", plural: "Screens: feature" },
  admin: { group: "Screens" },
  fields,
};
export const GalleryGridBlock: Block = {
  slug: "galleryGrid",
  interfaceName: "GalleryGridBlock",
  labels: { singular: "Screens: grid", plural: "Screens: grid" },
  admin: { group: "Screens" },
  fields,
};
