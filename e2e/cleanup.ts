/** Removes what the e2e tests saved in the development database. */
import config from "@payload-config";
import { getPayload } from "payload";
import { E2E_EMAIL } from "./constants";
import { removeProposals } from "./remove-proposals";

const payload = await getPayload({ config });
await payload.delete({ collection: "contactMessages", where: { email: { equals: E2E_EMAIL } } });
await removeProposals(payload);
process.exit(0);
