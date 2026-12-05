/** Removes what the e2e tests saved in the development database. */
import config from "@payload-config";
import { getPayload } from "payload";
import { E2E_EMAIL, E2E_PROPOSALS } from "./constants";

const payload = await getPayload({ config });
const slugs = Object.values(E2E_PROPOSALS).map((p) => p.slug);
await payload.delete({ collection: "contactMessages", where: { email: { equals: E2E_EMAIL } } });
await payload.delete({ collection: "proposals", where: { slug: { in: slugs } } });
await payload.delete({ collection: "rateLimits", where: { scope: { in: slugs.map((slug) => `proposal:${slug}`) } } });
process.exit(0);
