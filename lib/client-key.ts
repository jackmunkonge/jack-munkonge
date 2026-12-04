import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { getEnv } from "./env";

/**
 * A stable, anonymous key for the visitor. Netlify sets `x-nf-client-connection-ip` itself, so a visitor
 * cannot choose it; locally the header is absent and everyone shares one key.
 */
export async function clientKey() {
  const ip = (await headers()).get("x-nf-client-connection-ip") ?? "unknown";
  return createHmac("sha256", getEnv().PAYLOAD_SECRET).update(ip).digest("base64url");
}
