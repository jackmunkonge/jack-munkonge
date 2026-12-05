/** Marks the messages the tests create, so they can be removed afterwards. */
export const E2E_EMAIL = "e2e@example.invalid";

/** Proposals created before the tests and removed afterwards. */
export const E2E_PROPOSALS = {
  first: { slug: "e2e-first", password: "e2e-first-password" },
  other: { slug: "e2e-other", password: "e2e-other-password" },
  draft: { slug: "e2e-draft", password: "e2e-draft-password" },
  expired: { slug: "e2e-expired", password: "e2e-expired-password" },
};
