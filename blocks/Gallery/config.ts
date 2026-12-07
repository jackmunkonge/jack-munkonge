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

/** One picture shown, the rest only named. */
export const GalleryStackBlock: Block = {
  slug: "galleryStack",
  interfaceName: "GalleryStackBlock",
  labels: { singular: "Screens: stack", plural: "Screens: stack" },
  admin: { group: "Screens" },
  fields: [
    { name: "label", type: "text" },
    { name: "heading", type: "text", required: true },
    { name: "text", type: "textarea" },
    { name: "image", type: "upload", relationTo: "media", required: true, admin: { description: "Opens full screen when a visitor clicks it." } },
    { name: "title", type: "text", required: true, admin: { description: "The name of the screen shown. For example: Homepage" } },
    { name: "caption", type: "textarea" },
    {
      name: "later",
      type: "array",
      required: true,
      minRows: 1,
      maxRows: 4,
      admin: { description: "Screens held back. Only their names are shown, stacked behind the picture." },
      fields: [{ name: "title", type: "text", required: true }],
    },
    { name: "laterLabel", type: "text", defaultValue: "On the call", admin: { description: "Follows each held-back name." } },
    { name: "note", type: "text", admin: { description: "A small note under the text." } },
  ],
};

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
