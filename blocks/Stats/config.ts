import type { Block, Field } from "payload";

const stats: Field = {
  name: "stats",
  type: "array",
  required: true,
  minRows: 1,
  fields: [
    { name: "figure", type: "text", required: true, admin: { description: "For example: 73%" } },
    { name: "label", type: "text", required: true },
    { name: "text", type: "textarea" },
  ],
};
const heading: Field = { name: "heading", type: "text", required: true };
const takeaway: Field = { name: "takeaway", type: "text" };
const sources: Field = { name: "sources", type: "textarea", admin: { description: "One source per line. Shown small at the foot." } };

export const StatsRowBlock: Block = {
  slug: "statsRow",
  interfaceName: "StatsRowBlock",
  labels: { singular: "Figures: row", plural: "Figures: row" },
  admin: { group: "Figures" },
  fields: [heading, stats, takeaway, sources],
};

export const StatsSplitBlock: Block = {
  slug: "statsSplit",
  interfaceName: "StatsSplitBlock",
  labels: { singular: "Figures: split", plural: "Figures: split" },
  admin: { group: "Figures" },
  fields: [heading, takeaway, stats, sources],
};

export const StatsSumBlock: Block = {
  slug: "statsSum",
  interfaceName: "StatsSumBlock",
  labels: { singular: "Figures: sum", plural: "Figures: sum" },
  admin: { group: "Figures" },
  fields: [
    heading,
    { name: "lead", type: "text", admin: { description: "A worked example as the headline. For example: 1,000 visitors × 1–2% = 10–20 orders" } },
    { name: "leadNote", type: "text", admin: { description: "Shown under the lead." } },
    stats,
    takeaway,
    sources,
  ],
};
