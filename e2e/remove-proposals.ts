import type { Payload } from "payload";
import { E2E_PROPOSALS, E2E_STORY } from "./constants";

/** Removes the proposals the tests use, the picture they use, and their password attempts. */
export async function removeProposals(payload: Payload) {
  const slugs = [...Object.values(E2E_PROPOSALS).map((p) => p.slug), E2E_STORY.slug];
  const context = { disableRevalidate: true };
  await payload.delete({ collection: "proposals", where: { slug: { in: slugs } } });
  await payload.delete({ context, collection: "media", where: { alt: { equals: E2E_STORY.alt } } });
  await payload.delete({ collection: "rateLimits", where: { scope: { in: slugs.map((slug) => `proposal:${slug}`) } } });
}
