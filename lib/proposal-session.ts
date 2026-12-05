import { cookies } from "next/headers";
import { getEnv } from "./env";
import { accessCookieName, verifyToken } from "./proposal-access";

/** Whether this visitor's cookie opens the proposal. */
export async function hasAccess(proposal: { slug: string; passwordHash: string }) {
  const token = (await cookies()).get(accessCookieName(proposal.slug))?.value;
  return token !== undefined && verifyToken(proposal, token, getEnv().PROPOSAL_COOKIE_SECRET);
}
