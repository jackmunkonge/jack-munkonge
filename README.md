# jackmunkonge.com

A portfolio site with private, password-protected proposal pages, edited through a CMS.

- **Homepage:** featured projects, clients and a contact form.
- **Proposals** at `/<slug>`: a password gate, then a scroll-animated pitch, with a PDF download.
- **Admin** at `/admin`: all content is edited here.

## Stack

| Part | Used for |
| --- | --- |
| Next.js 16 (App Router, Cache Components) | The site |
| Payload CMS 3 | Content, admin and login, inside the same app |
| Neon Postgres | Database |
| Netlify | Hosting, DNS and uploaded files (Netlify Blobs) |
| Resend | Sending the contact form, and receiving mail at contact@jackmunkonge.com |
| GSAP and Lenis | Scroll animation |
| `@react-pdf/renderer` | Proposal PDFs, generated on the server |

## Run it locally

You need Node 24 or later and a Neon **development** branch. Never point local work at the production database.

```bash
npm install
cp .env.example .env.local        # then fill it in
npm run migrate                   # create the tables
npm run seed                      # first admin, placeholder content and a /demo proposal
npm run dev                       # http://localhost:3000
```

Leave `NETLIFY_SITE_ID` and `NETLIFY_AUTH_TOKEN` blank locally, so uploads go to `media/` and not to production.
Without `RESEND_API_KEY`, emails are printed to the terminal instead of sent.

## Commands

| Command | Does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint`, `npm run typecheck` | Static checks |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Browser tests (Playwright), at 1440px and 375px |
| `npm run migrate:create` | New migration after changing a collection, global or block |
| `npm run generate:types` | Refresh `payload-types.ts` |
| `npm run generate:importmap` | Refresh the admin's import map after adding admin components or plugins |
| `npm run previews` | Retake the block pictures shown in the admin's block picker (`public/block-previews/`); stop any dev server in this folder first |
| `npm run seed` | Fill missing content; see the warning in [docs/DEPLOY.md](docs/DEPLOY.md) |

The browser tests need `npx playwright install chromium` once. They start their own server, so **stop
`npm run dev` first**. They create test records in the development database and remove them afterwards.

## Writing a proposal

1. In `/admin`, create a **Proposal**. Its slug becomes the address.
2. Set a password of at least 8 characters. Leaving the field blank later keeps the current one.
3. Add sections, then set the status to **live**. An expiry date is optional.
4. Send the client the address and the password.

Changing the password locks out everyone who had unlocked it. Draft, archived and expired proposals show the
not-found page. An unlocked browser stays unlocked for 30 days.

## Layout

```
app/(site)/            the public site; (home)/ has the nav and footer, [proposal]/ the proposals
app/(payload)/         admin and REST API
blocks/<Name>/         one proposal section type each
collections/ globals/  content model
components/motion/     reusable scroll animations
lib/                   server logic; lib/pdf/ draws the PDF
migrations/            database migrations
```

### Adding a proposal block

1. Create `blocks/<Name>/` with `config.ts` (fields), `Scroll.tsx` (the page) and `Document.tsx` (the PDF).
2. Add the config to `blocks/configs.ts`.
3. Run `npm run generate:types`.
4. Add the renderers to `blocks/registry.tsx` and `blocks/documentRegistry.tsx`.
5. Run `npm run migrate:create`, then `npm run migrate`.
6. Add sample content for it to `lib/block-previews.ts` (the build fails without it), then run `npm run previews`.

A slide with more than one look is one block for each look, named alike (`cover`, `coverSplit`, `coverCentred`) and
sharing an `admin.group`, so the admin lists them together. The variants of a family may share fields and one
`Document.tsx` (see `blocks/Stats`). Make sure every picture a block uses is listed in `proposalMedia`
(`lib/pdf/images.ts`) or it will be missing from the PDF.

## How a few things work

- **Proposal access.** Passwords are stored as scrypt hashes. Unlocking sets a signed, http-only cookie scoped
  to that proposal. Each IP address gets 5 attempts per proposal every 10 minutes.
- **Status codes.** A missing proposal shows the not-found page, marked `noindex`, but answers `200`: Cache
  Components sends the status before the database lookup finishes. This is accepted.
- **Motion.** Desktop gets pinning and reveals, phones get fade-ups, and reduced motion gets none. Content is
  complete and readable before any script runs.
- **PDF.** `/<slug>/document` is built on the server with embedded fonts, so it does not depend on the visitor's
  browser, and the same content gives the same file. The fonts do not cover emoji or scripts such as Chinese or
  Arabic.
- **Caching.** The homepage is cached and refreshed as soon as content is saved in the admin. Proposals are never
  cached.

## Deploying

See [docs/DEPLOY.md](docs/DEPLOY.md).
