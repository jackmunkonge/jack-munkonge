import type { Block } from "payload";

export const StatementBlock: Block = {
  slug: "statement",
  interfaceName: "StatementBlock",
  fields: [{ name: "sentence", type: "textarea", required: true }],
};
