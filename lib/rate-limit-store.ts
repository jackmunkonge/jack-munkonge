import type { Payload, Where } from "payload";
import type { AttemptStore } from "./rate-limit";

const collection = "rateLimits";

export const payloadAttemptStore = (payload: Payload): AttemptStore => ({
  async prune(scope, before) {
    await payload.delete({ collection, where: { and: [{ scope: { equals: scope } }, { at: { less_than: before.toISOString() } }] } });
  },
  async add({ key, scope, at }) {
    return (await payload.create({ collection, data: { key, scope, at: at.toISOString() } })).id;
  },
  async count(key, scope, since) {
    const where: Where = {
      and: [{ key: { equals: key } }, { scope: { equals: scope } }, { at: { greater_than_equal: since.toISOString() } }],
    };
    return (await payload.count({ collection, where })).totalDocs;
  },
  async remove(id) {
    await payload.delete({ collection, id });
  },
});
