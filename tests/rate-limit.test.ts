import { describe, expect, it } from "vitest";
import { takeAttempt, type AttemptStore, type Limit } from "@/lib/rate-limit";

function memoryStore() {
  let rows: { id: number; key: string; scope: string; at: Date }[] = [];
  let next = 0;
  const store: AttemptStore = {
    async prune(scope, before) {
      rows = rows.filter((row) => row.scope !== scope || row.at >= before);
    },
    async add(attempt) {
      rows.push({ id: ++next, ...attempt });
      return next;
    },
    async count(key, scope, since) {
      return rows.filter((row) => row.key === key && row.scope === scope && row.at >= since).length;
    },
    async remove(id) {
      rows = rows.filter((row) => row.id !== id);
    },
  };
  return { store, size: () => rows.length };
}

const limit: Limit = { scope: "contact", max: 3, windowMs: 600_000 };
const at = (seconds: number) => new Date(Date.UTC(2026, 0, 1) + seconds * 1000);

describe("takeAttempt", () => {
  it("allows up to the limit, then refuses", async () => {
    const { store } = memoryStore();
    for (const second of [0, 1, 2]) expect(await takeAttempt(store, "a", limit, at(second))).toBe(true);
    expect(await takeAttempt(store, "a", limit, at(3))).toBe(false);
  });
  it("keeps keys and scopes apart", async () => {
    const { store } = memoryStore();
    for (const second of [0, 1, 2]) await takeAttempt(store, "a", limit, at(second));
    expect(await takeAttempt(store, "b", limit, at(3))).toBe(true);
    expect(await takeAttempt(store, "a", { ...limit, scope: "proposal:demo" }, at(3))).toBe(true);
  });
  it("opens again once the window has passed, even after retries while blocked", async () => {
    const { store } = memoryStore();
    for (const second of [0, 1, 2]) await takeAttempt(store, "a", limit, at(second));
    for (const second of [100, 300, 599]) expect(await takeAttempt(store, "a", limit, at(second))).toBe(false);
    expect(await takeAttempt(store, "a", limit, at(601))).toBe(true);
  });
  it("forgets expired attempts", async () => {
    const { store, size } = memoryStore();
    for (const key of ["a", "b", "c"]) await takeAttempt(store, key, limit, at(0));
    await takeAttempt(store, "d", limit, at(601));
    expect(size()).toBe(1);
  });
  it("never lets simultaneous attempts exceed the limit", async () => {
    const { store } = memoryStore();
    const results = await Promise.all(Array.from({ length: 10 }, () => takeAttempt(store, "a", limit, at(0))));
    expect(results.filter(Boolean).length).toBeLessThanOrEqual(limit.max);
  });
});
