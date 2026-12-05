import { describe, expect, it } from "vitest";
import { formatDate, formatMoney, total } from "@/lib/format";

describe("proposal formatting", () => {
  it("shows pence only when there are some", () => {
    expect(formatMoney(3000, "GBP")).toBe("£3,000");
    expect(formatMoney(3000.5, "GBP")).toBe("£3,000.50");
  });
  it("adds amounts without rounding drift", () => {
    expect(total([{ amount: 0.1 }, { amount: 0.2 }])).toBe(0.3);
    expect(total([])).toBe(0);
  });
  it("writes the stored day", () => {
    expect(formatDate("2026-03-09T12:00:00.000Z")).toBe("9 March 2026");
  });
});
