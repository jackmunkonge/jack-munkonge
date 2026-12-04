import type { CollectionConfig } from "payload";
import { isAdmin } from "../lib/access";

export const ContactMessages: CollectionConfig = {
  slug: "contactMessages",
  admin: { useAsTitle: "email", defaultColumns: ["name", "email", "deliveryStatus", "createdAt"] },
  defaultSort: "-createdAt",
  // Messages are only ever created by the contact form's server action, which uses the Local API.
  access: { read: isAdmin, create: () => false, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "name", type: "text", required: true, maxLength: 200 },
    { name: "email", type: "email", required: true },
    { name: "message", type: "textarea", required: true, maxLength: 5000 },
    {
      name: "deliveryStatus",
      type: "select",
      required: true,
      defaultValue: "pending",
      options: ["pending", "sent", "failed"],
    },
  ],
};
