import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/proposal-access";

describe("proposal passwords", () => {
  it("round-trips and rejects a wrong password", async () => {
    const stored = await hashPassword("correct horse");
    expect(stored).not.toContain("correct horse");
    expect(await verifyPassword("correct horse", stored)).toBe(true);
    expect(await verifyPassword("correct horsE", stored)).toBe(false);
  });
  it("salts each hash", async () => {
    expect(await hashPassword("same password")).not.toBe(await hashPassword("same password"));
  });
  it("rejects malformed stored values", async () => {
    for (const stored of ["", "plain", "scrypt$$", "scrypt$abc$abc", "md5$a$b"]) {
      expect(await verifyPassword("x", stored)).toBe(false);
    }
  });
});
