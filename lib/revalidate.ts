import { revalidateTag } from "next/cache";
import type { PayloadRequest } from "payload";

/**
 * Hooks that make a CMS edit appear on the next visit. Scripts run outside Next, where there is no cache
 * to clear, and pass `context: { disableRevalidate: true }`.
 */
export function revalidates(...tags: string[]) {
  const hook = <T>({ doc, req }: { doc: T; req: PayloadRequest }) => {
    if (!req.context.disableRevalidate) {
      // Expire at once rather than serve the old page while a new one builds.
      for (const tag of tags) revalidateTag(tag, { expire: 0 });
    }
    return doc;
  };
  return { afterChange: [hook], afterDelete: [hook] };
}

/** Globals cannot be deleted, so they only need the change hook. */
export const revalidatesGlobal = (...tags: string[]) => ({ afterChange: revalidates(...tags).afterChange });
