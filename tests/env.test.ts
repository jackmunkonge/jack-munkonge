import { describe, expect, it } from "vitest";
import { parseEnv } from "@/lib/env";

const base = {
  DATABASE_URL: "postgres://x",
  PAYLOAD_SECRET: "x".repeat(32),
  PROPOSAL_COOKIE_SECRET: "y".repeat(32),
};

describe("parseEnv", () => {
  it("requires DATABASE_URL", () => {
    expect(() => parseEnv({ ...base, DATABASE_URL: undefined })).toThrow();
  });
  it("requires long-enough secrets", () => {
    expect(() => parseEnv({ ...base, PAYLOAD_SECRET: "short" })).toThrow();
    expect(() => parseEnv({ ...base, PROPOSAL_COOKIE_SECRET: "short" })).toThrow();
  });
  it("defaults the site URL and rejects a bad one", () => {
    expect(parseEnv(base).NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
    expect(() => parseEnv({ ...base, NEXT_PUBLIC_SITE_URL: "not-a-url" })).toThrow();
  });
});
