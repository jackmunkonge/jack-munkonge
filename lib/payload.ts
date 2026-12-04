import config from "@payload-config";
import { getPayload } from "payload";

/** Payload's Local API. `getPayload` keeps one instance per process. */
export const getPayloadClient = () => getPayload({ config });
