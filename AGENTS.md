<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project notes

A portfolio with password-gated proposals: Next.js 16 with Cache Components, Payload 3 on Neon, deployed to
Netlify. Setup and layout are in `README.md`; deployment in `docs/DEPLOY.md`.

## Before handing work over

- `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.
- `npm run test:e2e` starts its own dev server, so it fails if one is already running in this folder.
- Merging to `main` deploys to production and spends Netlify credits.

## Rules that are easy to break

- **Local work uses the Neon `dev` branch.** Scripts and tests write to whatever `DATABASE_URL` names.
- **Schema changes need a migration** (`npm run migrate:create`); Payload's `push` is off.
- **A new block** needs `config.ts`, `Scroll.tsx` and `Document.tsx`, plus entries in `blocks/configs.ts`,
  `blocks/registry.tsx` and `blocks/documentRegistry.tsx`.
- **Proposals are private.** Never cache them, list them, or put their content in metadata. Load content only after
  `hasAccess`. `passwordHash` stays on the server.
- **Reading the clock** on a server render needs `await connection()` first.
- **Proposal pages answer 200 when not found.** Known and accepted. `htmlLimitedBots` fixes it but stops the
  homepage being cached.
- **Motion** goes through `useMotion`; markup must be readable without it.
- **The PDF stays deterministic:** server-side only, embedded fonts, no clock, and fail rather than omit.
