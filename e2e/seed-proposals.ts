/** Creates the proposals the e2e tests open, in the development database. */
import config from "@payload-config";
import { getPayload } from "payload";
import { E2E_PROPOSALS } from "./constants";

const payload = await getPayload({ config });
await payload.delete({ collection: "proposals", where: { slug: { in: Object.values(E2E_PROPOSALS).map((p) => p.slug) } } });
for (const [kind, proposal] of Object.entries(E2E_PROPOSALS)) {
  await payload.create({
    collection: "proposals",
    data: {
      ...proposal,
      title: `Title of ${proposal.slug}`,
      clientName: `Client of ${proposal.slug}`,
      status: kind === "draft" ? "draft" : "live",
      expiresAt: kind === "expired" ? new Date(Date.now() - 60_000).toISOString() : null,
    },
  });
}
process.exit(0);
