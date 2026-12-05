import { createHmac, randomBytes, scrypt, timingSafeEqual, type BinaryLike } from "node:crypto";
import type { Proposal } from "../payload-types";

const KEY_LENGTH = 64;
const SALT_LENGTH = 16;

/** Only a live proposal that has not passed its expiry can be seen, even with the password. */
export function isViewable({ status, expiresAt }: Pick<Proposal, "status" | "expiresAt">, now = new Date()) {
  return status === "live" && (!expiresAt || new Date(expiresAt) > now);
}

/** How long an unlocked proposal stays unlocked, in seconds. */
export const ACCESS_LIFETIME_S = 30 * 24 * 60 * 60;

export const accessCookieName = (slug: string) => `pp_${slug}`;

const derive = (password: string, salt: BinaryLike) =>
  new Promise<Buffer>((resolve, reject) => {
    scrypt(password.normalize("NFKC"), salt, KEY_LENGTH, (error, key) => (error ? reject(error) : resolve(key)));
  });

/** Returns `scrypt$<salt>$<key>`, both base64. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(SALT_LENGTH);
  const key = await derive(password, salt);
  return `scrypt$${salt.toString("base64")}$${key.toString("base64")}`;
}

/** False for a wrong password and for any stored value this module did not produce. */
export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [scheme, salt, key, ...rest] = stored.split("$");
  if (scheme !== "scrypt" || !salt || !key || rest.length > 0) return false;
  const expected = Buffer.from(key, "base64");
  if (expected.length !== KEY_LENGTH) return false;
  return timingSafeEqual(await derive(password, Buffer.from(salt, "base64")), expected);
}

interface AccessGrant {
  slug: string;
  passwordHash: string;
}

const signature = ({ slug, passwordHash }: AccessGrant, expires: string, secret: string) =>
  createHmac("sha256", secret).update(`${slug}|${passwordHash}|${expires}`).digest("base64url");

/**
 * Returns `<expiry>.<signature>`. The signature covers the slug and the password hash, so a token opens
 * only its own proposal, and changing that proposal's password invalidates it.
 */
export function signToken(grant: AccessGrant, secret: string, now = Date.now()): string {
  const expires = String(Math.floor(now / 1000) + ACCESS_LIFETIME_S);
  return `${expires}.${signature(grant, expires, secret)}`;
}

export function verifyToken(grant: AccessGrant, token: string, secret: string, now = Date.now()): boolean {
  const [expires, given, ...rest] = token.split(".");
  if (!expires || !/^\d+$/.test(expires) || !given || rest.length > 0) return false;
  const expected = Buffer.from(signature(grant, expires, secret));
  const actual = Buffer.from(given);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return false;
  return Number(expires) * 1000 > now;
}
