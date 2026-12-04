import { describe, expect, it } from "vitest";
import { RESERVED_SLUGS, checkProposalSlug, checkSlugFormat } from "@/lib/slug";
import { checkWebUrl } from "@/lib/url";

describe("checkProposalSlug", () => {
  it("accepts lowercase words joined by single hyphens", () => {
    for (const slug of ["demo", "acme-rebrand", "q3-2026", "a".repeat(64)]) expect(checkProposalSlug(slug)).toBe(true);
  });
  it("rejects every reserved path", () => {
    for (const slug of RESERVED_SLUGS) expect(checkProposalSlug(slug)).not.toBe(true);
  });
  it("rejects anything that is not a clean path segment", () => {
    for (const slug of ["", undefined, "Acme", "a b", "a/b", "../x", "-a", "a-", "a--b", "a.pdf", "a".repeat(65)]) {
      expect(checkProposalSlug(slug)).not.toBe(true);
    }
  });
  it("only reserves paths for proposals", () => {
    expect(checkSlugFormat("work")).toBe(true);
  });
});

describe("checkWebUrl", () => {
  it("allows empty and web addresses only", () => {
    for (const url of [undefined, "", "https://example.com/a", "http://example.com"]) expect(checkWebUrl(url)).toBe(true);
    for (const url of ["javascript:alert(1)", "data:text/html,x", "example.com", "mailto:a@b.co"]) {
      expect(checkWebUrl(url)).not.toBe(true);
    }
  });
});
