# Deployment (Vercel)

The app deploys as one Vercel project: the site, the admin and the API together.

## One-time setup

1. **Import the Git repository** into Vercel. The framework preset is Next.js.
2. **Build command:** `pnpm ci`. It runs `payload migrate` and then `pnpm build`, so the database
   schema always matches the deployed code.
3. **Database:** in the Storage tab, add the **Neon** (Postgres) integration for Production and
   Preview, with a database branch for each preview and the prefix `POSTGRES`, so it sets
   `POSTGRES_URL` ([how it is set up](local-development.md#how-it-is-set-up-once-per-project)).
4. **Blob storage:** in the Storage tab, create a **Blob** store and connect it to the project.
   This sets `BLOB_READ_WRITE_TOKEN`. Media uploads go straight from the browser to Blob, so large
   files never pass through a serverless function.
5. **Environment variables**, for Production and Preview:

   | Variable                 | Value                                                      |
   | ------------------------ | ---------------------------------------------------------- |
   | `PAYLOAD_SECRET`         | Long random string (e.g. `openssl rand -hex 32`)           |
   | `NEXT_PUBLIC_SERVER_URL` | Public site URL, no trailing slash (`https://example.com`) |
   | `CRON_SECRET`            | Long random string; Vercel Cron sends it as a bearer token |
   | `POSTGRES_URL`           | Set by Neon                                                |
   | `BLOB_READ_WRITE_TOKEN`  | Set by Blob                                                |

6. **Analytics:** enable **Web Analytics** in the project's Analytics tab. The site already
   renders `<Analytics />`.
7. **Deploy.** Open `/admin`, create the first user, then either enter the real content or click
   the seed button once to start from the sample content.

## Every deploy

- Push to the main branch for production, or to any branch for a preview.
- Migrations run automatically in the build. A failed migration fails the deploy, so the old
  version stays live.
- Content edits don't need a deploy: saving in the admin revalidates the page right away.

## Notes

- **Preview deployments** get their own copy of the production database, deleted by a GitHub
  workflow when the PR closes. They share the production Blob store. Local development uses the
  `dev` branch. See [local development](local-development.md).
- **Videos:** upload video files to the same Blob store from the Vercel dashboard and paste their
  URL into an item's click action. See
  [content-model.md](content-model.md#hosting-a-video-on-vercel-blob).
- **Domains:** after adding a custom domain, update `NEXT_PUBLIC_SERVER_URL` and redeploy. It is
  used for metadata, Open Graph URLs and the sitemap (`next-sitemap` runs after the build).
- **Docker:** the `Dockerfile` is the template's standalone example and is not maintained.
  To use it, set `output: 'standalone'` in `next.config.ts` and test it first.
