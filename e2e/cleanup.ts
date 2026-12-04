/** Removes the messages the e2e tests saved in the development database. */
import config from "@payload-config";
import { getPayload } from "payload";
import { E2E_EMAIL } from "./constants";

const payload = await getPayload({ config });
await payload.delete({ collection: "contactMessages", where: { email: { equals: E2E_EMAIL } } });
process.exit(0);
