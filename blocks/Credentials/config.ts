import type { Block } from "payload";

export const CredentialsBlock: Block = {
  slug: "credentials",
  interfaceName: "CredentialsBlock",
  labels: { singular: "About / Why me", plural: "About / Why me" },
  fields: [
    { name: "label", type: "text", defaultValue: "Why me" },
    { name: "heading", type: "text", required: true },
    { name: "text", type: "textarea" },
    { name: "points", type: "array", fields: [{ name: "text", type: "text", required: true }] },
    { name: "image", type: "upload", relationTo: "media", admin: { description: "Use a picture of your own work." } },
  ],
};
