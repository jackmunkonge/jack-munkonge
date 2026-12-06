import type { Block, Field } from "payload";

const fields: Field[] = [
  { name: "heading", type: "text", required: true },
  {
    name: "phases",
    type: "array",
    required: true,
    minRows: 1,
    fields: [
      { name: "name", type: "text", required: true },
      { name: "duration", type: "text", required: true, admin: { description: "For example: Weeks 1–3" } },
      { name: "startWeek", type: "number", min: 1, admin: { description: "The first week of the phase. Left blank, it follows the one before." } },
      { name: "weeks", type: "number", required: true, min: 1, admin: { description: "How many weeks it lasts." } },
    ],
  },
  { name: "notes", type: "array", admin: { description: "Short notes under the timeline." }, fields: [{ name: "text", type: "text", required: true }] },
];

export const TimelineGanttBlock: Block = {
  slug: "timelineGantt",
  interfaceName: "TimelineGanttBlock",
  labels: { singular: "Timeline: gantt", plural: "Timelines: gantt" },
  admin: { group: "Timeline" },
  fields,
};
export const TimelineBandsBlock: Block = {
  slug: "timelineBands",
  interfaceName: "TimelineBandsBlock",
  labels: { singular: "Timeline: bands", plural: "Timelines: bands" },
  admin: { group: "Timeline" },
  fields,
};
