export type BlobsTarget = { mode: "runtime" } | { mode: "remote"; siteID: string; token: string };

/**
 * Where uploads go: Netlify Blobs, or `null` for the local `media/` folder.
 *
 * `USE_NETLIFY_BLOBS` is inlined by `next.config.ts` during a Netlify build, so the running app does not
 * depend on which variables Netlify happens to expose to its functions.
 */
export function blobsTarget(): BlobsTarget | null {
  const { NETLIFY_SITE_ID: siteID, NETLIFY_AUTH_TOKEN: token } = process.env;
  if (siteID && token) return { mode: "remote", siteID, token };
  if (process.env.USE_NETLIFY_BLOBS === "true" || process.env.NETLIFY === "true") return { mode: "runtime" };
  return null;
}
