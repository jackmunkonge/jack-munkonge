/** Optional link fields end up in `href`, so only web addresses are accepted. */
export function checkWebUrl(value: unknown): true | string {
  if (value === undefined || value === null || value === "") return true;
  try {
    const { protocol } = new URL(String(value));
    if (protocol === "https:" || protocol === "http:") return true;
  } catch {
    // fall through to the message below
  }
  return "Enter a full web address, starting with https://";
}
