# Deploying jackmunkonge.com

Target: Netlify (free plan) + Neon Postgres + Resend. Provider limits change, so check each console rather than
trusting figures written down here.

There are two environments: **production** (`main` on Netlify) and **local**. Deploy Previews are off.

## 1. Accounts

- **Neon:** a project for this site, with its production branch and a `dev` branch for local work.
- **Netlify:** a site connected to the GitHub repository.
- **Resend:** an API key, and the domain verified for sending and receiving.

## 2. Environment variables

Set these in Netlify, and in `.env.local` for local work (`.env.example` is the template).

| Variable | Netlify | Local | Purpose |
| --- | --- | --- | --- |
| `DATABASE_URL` | production branch | `dev` branch | Neon **pooled** connection string |
| `PAYLOAD_SECRET` | yes | yes | 32+ characters: `openssl rand -base64 32` |
| `PROPOSAL_COOKIE_SECRET` | yes | yes | 32+ characters. Changing it locks every proposal again |
| `NEXT_PUBLIC_SITE_URL` | `https://jackmunkonge.com` | `http://localhost:3000` | Public address |
| `RESEND_API_KEY` | yes | optional | Contact form email |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_DEMO_PASSWORD` | no | for seeding | See section 5 |
| `NETLIFY_SITE_ID`, `NETLIFY_AUTH_TOKEN` | no (Netlify supplies them) | **blank** | Only for scripts run against production storage |

## 3. Deploy

Push or merge to `main`. `netlify.toml` runs `payload migrate` and then the Next.js build, so new migrations
reach production with the code that needs them. Keep the `@netlify/plugin-nextjs` entry: without it Netlify
publishes the raw build folder and every page returns 404.

Before merging:

```bash
npm run lint && npm run typecheck && npm test && npm run build && npm run test:e2e
```

**Credits.** The free plan has a monthly credit allowance that production deploys, bandwidth, compute and requests
all spend. If it runs out the site is paused until it renews. Merge in batches, and check usage in the Netlify
console.

## 4. Domain and email

- The domain's DNS is managed in Netlify; the registrar's nameservers point there. The apex is primary and `www`
  redirects to it.
- In Netlify DNS: Resend's receiving MX record, its SPF and DKIM sending records, and a DMARC record.
- Mail to contact@jackmunkonge.com, including form messages, appears in Resend under **Emails → Receiving**.
  Resend keeps it for a limited time; form messages are also kept in the admin under **Contact Messages**.

## 5. First content

On a new database the first admin can be created at `/admin`, straight after the first deploy. To fill
placeholder content from your machine instead:

```zsh
(
  read -rs "DATABASE_URL?Production DATABASE_URL: "; echo
  read -r  "NETLIFY_SITE_ID?Netlify site ID: "
  read -rs "NETLIFY_AUTH_TOKEN?Netlify access token: "; echo
  read -rs "SEED_DEMO_PASSWORD?Demo password (8+ characters): "; echo
  export DATABASE_URL NETLIFY_SITE_ID NETLIFY_AUTH_TOKEN SEED_DEMO_PASSWORD
  npm run seed
)
```

- The site ID is in the site's configuration (also labelled Project ID). Create a short-lived access token in
  your Netlify user settings, and delete it afterwards.
- If the database has no user yet, also export `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`.
- **Warning:** the seed skips what exists, matching clients by name and projects by slug. If you renamed or
  deleted placeholders, running it again recreates them as featured.

## 6. Verify

```bash
curl -sI https://jackmunkonge.com/demo            # cache-control: private ... no-store
curl -s  https://jackmunkonge.com/demo | grep -o '<meta name="robots"[^>]*>'   # noindex, nofollow
curl -s  https://jackmunkonge.com/sitemap.xml     # the homepage only
```

In a browser:

- Edit a project in `/admin`; the homepage updates without a deploy.
- Send the contact form; it appears in Resend, and replying goes to the sender.
- Unlock `/demo`, scroll it, and download the PDF. Check that its images are there.

## 7. If something breaks

- **Netlify's function logs** show server errors, including failed emails and PDF downloads.
- **A PDF fails to download:** an image it uses could not be read from storage. The PDF is not made without it.
- **Admin changes to the schema do nothing:** schema changes only happen through migrations (`push` is off).
