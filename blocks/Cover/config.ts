import type { Block, Field } from "payload";

const shared: Field[] = [
  { name: "title", type: "text", required: true },
  { name: "subtitle", type: "text", admin: { description: "A line under the title." } },
  { name: "clientName", type: "text" },
  { name: "date", type: "date" },
  { name: "logo", type: "upload", relationTo: "media" },
];

export const CoverBlock: Block = { slug: "cover", interfaceName: "CoverBlock", labels: { singular: "Cover: editorial", plural: "Covers: editorial" }, admin: { group: "Cover" }, fields: shared };

export const CoverSplitBlock: Block = {
  slug: "coverSplit",
  interfaceName: "CoverSplitBlock",
  labels: { singular: "Cover: split", plural: "Covers: split" },
  admin: { group: "Cover" },
  fields: [...shared, { name: "image", type: "upload", relationTo: "media", admin: { description: "Fills the right side." } }],
};

export const CoverCentredBlock: Block = {
  slug: "coverCentred",
  interfaceName: "CoverCentredBlock",
  labels: { singular: "Cover: centred", plural: "Covers: centred" },
  admin: { group: "Cover" },
  fields: shared,
};
