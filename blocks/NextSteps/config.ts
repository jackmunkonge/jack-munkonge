import type { Block } from "payload";
import { checkWebUrl } from "../../lib/url";

export const NextStepsBlock: Block = {
  slug: "nextSteps",
  interfaceName: "NextStepsBlock",
  labels: { singular: "Next Steps", plural: "Next Steps" },
  fields: [
    { name: "heading", type: "text", required: true },
    { name: "steps", type: "array", fields: [{ name: "text", type: "text", required: true }] },
    { name: "message", type: "textarea", admin: { description: "A closing line above the buttons." } },
    { name: "email", type: "email" },
    { name: "calendarUrl", type: "text", validate: checkWebUrl },
  ],
};
