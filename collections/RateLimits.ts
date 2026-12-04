import type { CollectionConfig } from "payload";
import { isAdmin } from "../lib/access";

/** Short-lived attempt records for the contact form and proposal passwords. Written only by the server. */
export const RateLimits: CollectionConfig = {
  slug: "rateLimits",
  admin: { hidden: true },
  access: { read: isAdmin, create: () => false, update: () => false, delete: isAdmin },
  fields: [
    // A keyed hash of the visitor's IP address, never the address itself.
    { name: "key", type: "text", required: true, index: true },
    { name: "scope", type: "text", required: true, index: true },
    { name: "at", type: "date", required: true, index: true },
  ],
};
