"use server";

import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { setTimeout as sleep } from "node:timers/promises";
import { clientKey } from "@/lib/client-key";
import { getEnv } from "@/lib/env";
import { getPayloadClient } from "@/lib/payload";
import { ACCESS_LIFETIME_S, accessCookieName, signToken, verifyPassword } from "@/lib/proposal-access";
import { findViewableProposal } from "@/lib/proposals";
import { takeAttempt } from "@/lib/rate-limit";
import { payloadAttemptStore } from "@/lib/rate-limit-store";

export type UnlockState = { status: "idle" | "wrong" | "limited" };

const ATTEMPTS = { max: 5, windowMs: 10 * 60 * 1000 };
const FAILURE_DELAY_MS = 600;

export async function unlock(slug: string, _previous: UnlockState, form: FormData): Promise<UnlockState> {
  const proposal = await findViewableProposal(slug);
  if (!proposal) notFound();

  const store = payloadAttemptStore(await getPayloadClient());
  if (!(await takeAttempt(store, await clientKey(), { ...ATTEMPTS, scope: `proposal:${proposal.slug}` }))) {
    return { status: "limited" };
  }

  const password = form.get("password");
  if (typeof password !== "string" || !(await verifyPassword(password, proposal.passwordHash))) {
    await sleep(FAILURE_DELAY_MS);
    return { status: "wrong" };
  }

  (await cookies()).set(accessCookieName(proposal.slug), signToken(proposal, getEnv().PROPOSAL_COOKIE_SECRET), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: `/${proposal.slug}`,
    maxAge: ACCESS_LIFETIME_S,
  });
  redirect(`/${proposal.slug}`);
}
