import type { Access } from "payload";

/** Only Jack has an account, so any logged-in user is an admin. */
export const isAdmin: Access = ({ req }) => Boolean(req.user);
