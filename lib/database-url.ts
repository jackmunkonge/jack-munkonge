/**
 * Neon hands out `sslmode=require`, which `pg` currently treats as `verify-full` and warns that a future
 * major version will weaken. Asking for `verify-full` explicitly keeps today's certificate checks.
 */
export const strictSsl = (url: string) => url.replace(/([?&]sslmode=)(prefer|require|verify-ca)(?=&|$)/, "$1verify-full");
