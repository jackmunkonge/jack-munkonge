import { describe, expect, it } from "vitest";
import { ACCESS_LIFETIME_S, isViewable, signToken, verifyToken } from "@/lib/proposal-access";

const secret = "s".repeat(32);
const grant = { slug: "acme", passwordHash: "scrypt$c2FsdA==$a2V5" };
const now = Date.UTC(2026, 0, 1);
const token = signToken(grant, secret, now);

describe("proposal access tokens", () => {
  it("opens its own proposal", () => {
    expect(verifyToken(grant, token, secret, now)).toBe(true);
  });
  it("rejects a tampered token", () => {
    const [expires, signature] = token.split(".");
    const flipped = (signature[0] === "A" ? "B" : "A") + signature.slice(1);
    for (const forged of [`${Number(expires) + 60}.${signature}`, `${expires}.${flipped}`, `${token}.x`, `${expires}.`, expires, ""]) {
      expect(verifyToken(grant, forged, secret, now)).toBe(false);
    }
  });
  it("expires", () => {
    const end = now + ACCESS_LIFETIME_S * 1000;
    expect(verifyToken(grant, token, secret, end - 1000)).toBe(true);
    expect(verifyToken(grant, token, secret, end)).toBe(false);
  });
  it("is invalidated by a password change", () => {
    expect(verifyToken({ ...grant, passwordHash: "scrypt$b3RoZXI=$a2V5" }, token, secret, now)).toBe(false);
  });
  it("does not open another proposal, even with the same password hash", () => {
    expect(verifyToken({ ...grant, slug: "other" }, token, secret, now)).toBe(false);
  });
  it("depends on the secret", () => {
    expect(verifyToken(grant, token, "t".repeat(32), now)).toBe(false);
  });
});

describe("proposal visibility", () => {
  const at = new Date(now);
  it("needs a live status", () => {
    expect(isViewable({ status: "live" }, at)).toBe(true);
    expect(isViewable({ status: "draft" }, at)).toBe(false);
    expect(isViewable({ status: "archived" }, at)).toBe(false);
  });
  it("ends at the expiry time", () => {
    expect(isViewable({ status: "live", expiresAt: new Date(now + 1000).toISOString() }, at)).toBe(true);
    expect(isViewable({ status: "live", expiresAt: at.toISOString() }, at)).toBe(false);
  });
});
