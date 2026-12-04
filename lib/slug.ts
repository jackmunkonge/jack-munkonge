/** Paths the app (or its host) already serves, so no proposal may claim them. */
export const RESERVED_SLUGS: readonly string[] = [
  "admin",
  "api",
  "contact",
  "document",
  "favicon.ico",
  "media",
  "not-found",
  "robots.txt",
  "sitemap.xml",
  "work",
  "_next",
  "_netlify",
];

const MAX_LENGTH = 64;
const FORMAT = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** `true`, or the message to show beside the field. */
export function checkSlugFormat(value: unknown): true | string {
  if (typeof value !== "string" || value === "") return "A slug is required.";
  if (value.length > MAX_LENGTH) return `Use at most ${MAX_LENGTH} characters.`;
  if (!FORMAT.test(value)) return "Use lowercase letters, numbers and single hyphens, such as acme-rebrand.";
  return true;
}

/** Proposals live at the site root, so their slugs must also avoid reserved paths. */
export function checkProposalSlug(value: unknown): true | string {
  if (typeof value === "string" && RESERVED_SLUGS.includes(value)) return `“${value}” is reserved by the site.`;
  return checkSlugFormat(value);
}
