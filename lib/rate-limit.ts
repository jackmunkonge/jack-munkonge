export interface AttemptStore {
  /** Forgets every attempt in `scope` made before `before`, whoever made it. */
  prune(scope: string, before: Date): Promise<void>;
  add(attempt: { key: string; scope: string; at: Date }): Promise<string | number>;
  count(key: string, scope: string, since: Date): Promise<number>;
  remove(id: string | number): Promise<void>;
}

export interface Limit {
  scope: string;
  max: number;
  windowMs: number;
}

/**
 * Records an attempt and says whether it is allowed. The attempt is written before it is counted, so
 * simultaneous requests cannot all slip under the limit. Refused attempts are removed again, so retrying
 * while blocked does not extend the block.
 */
export async function takeAttempt(store: AttemptStore, key: string, { scope, max, windowMs }: Limit, now = new Date()) {
  const since = new Date(now.getTime() - windowMs);
  await store.prune(scope, since);
  const id = await store.add({ key, scope, at: now });
  if ((await store.count(key, scope, since)) <= max) return true;
  await store.remove(id);
  return false;
}
