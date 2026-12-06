import { describe, expect, it } from "vitest";
import { formatDate } from "@/lib/format";

describe("proposal formatting", () => {
  it("writes the stored day", () => {
    expect(formatDate("2026-03-09T12:00:00.000Z")).toBe("9 March 2026");
  });
});
