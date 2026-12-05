import { getPayloadClient } from "./payload";
import { isViewable } from "./proposal-access";
import { checkProposalSlug } from "./slug";

/**
 * The proposal at this address, or null if visitors may not see one there. Never cached. The result carries
 * the password hash, so keep it on the server and show nothing but `clientName` before checking access.
 */
export async function findViewableProposal(slug: string) {
  if (checkProposalSlug(slug) !== true) return null;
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
