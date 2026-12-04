import type { CollectionConfig } from "payload";

/** Admin accounts only. Proposal visitors never get a user. */
export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email" },
  fields: [],
};
