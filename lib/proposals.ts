import { connection } from "next/server";
import { getPayloadClient } from "./payload";
import { isViewable } from "./proposal-access";
import { checkProposalSlug } from "./slug";

/** Everything on the page, with images and projects filled in. Only for visitors whose access is checked. */
export async function getProposalContent(id: number) {
  const payload = await getPayloadClient();
  return payload.findByID({ collection: "proposals", id, depth: 2 });
}

/**
 * The proposal at this address, or null if visitors may not see one there. Never cached. The result carries
 * the password hash, so keep it on the server and show nothing but `clientName` before checking access.
 */
export async function findViewableProposal(slug: string) {
  if (checkProposalSlug(slug) !== true) return null;
  // The expiry check reads the clock, so none of this may happen while prerendering.
  await connection();
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "proposals",
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    pagination: false,
    showHiddenFields: true,
  });
  const proposal = docs[0];
  if (!proposal?.passwordHash || !isViewable(proposal)) return null;
  return { ...proposal, passwordHash: proposal.passwordHash };
}
