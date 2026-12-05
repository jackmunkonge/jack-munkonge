import { ValidationError, type CollectionBeforeChangeHook, type CollectionConfig } from "payload";
import { proposalBlocks } from "../blocks/configs";
import { isAdmin } from "../lib/access";
import { hashPassword } from "../lib/proposal-access";
import { checkProposalSlug } from "../lib/slug";

const MIN_PASSWORD_LENGTH = 8;

/** Turns the write-only `password` into `passwordHash`, so the plain text is never stored or returned. */
const storePasswordHash: CollectionBeforeChangeHook = async ({ data, operation, req }) => {
  const { password, ...rest } = data;
  const fail = (message: string) => {
    throw new ValidationError({ collection: "proposals", errors: [{ path: "password", message }], req });
  };
  if (!password) {
    if (operation === "create") fail("Set a password for this proposal.");
    return rest;
  }
  if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
    fail(`Use at least ${MIN_PASSWORD_LENGTH} characters.`);
  }
  return { ...rest, passwordHash: await hashPassword(password) };
};

export const Proposals: CollectionConfig = {
  slug: "proposals",
  admin: { useAsTitle: "title", defaultColumns: ["title", "clientName", "slug", "status"] },
  // Public pages read proposals with the Local API, and only after checking the visitor's cookie.
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  // A copy would have no password of its own.
  disableDuplicate: true,
  hooks: { beforeChange: [storePasswordHash] },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      validate: checkProposalSlug,
      admin: { position: "sidebar", description: "The address of the proposal: jackmunkonge.com/<slug>" },
    },
    { name: "clientName", type: "text", required: true },
    {
      name: "password",
      type: "text",
      virtual: true,
      admin: {
        // Payload makes virtual fields read-only unless told otherwise.
        readOnly: false,
        position: "sidebar",
        autoComplete: "off",
        description: `At least ${MIN_PASSWORD_LENGTH} characters. Leave blank to keep the current password.`,
      },
    },
    { name: "passwordHash", type: "text", hidden: true, access: { create: () => false, update: () => false } },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: ["draft", "live", "archived"],
      admin: { position: "sidebar" },
    },
    { name: "expiresAt", type: "date", admin: { position: "sidebar", date: { pickerAppearance: "dayAndTime" } } },
    { name: "preparedFor", type: "text" },
    { name: "date", type: "date" },
    { name: "sections", type: "blocks", blocks: proposalBlocks },
  ],
};
