# Develop locally on a database branch

Local development never uses the production database. `pnpm dev`, `pnpm migrate`, `pnpm seed` and
anything else run on your machine use a `dev` branch of the Neon database: a copy of production
that you can change, break and reset. Production keeps the `main` branch.

So a mistaken seed, a migration you are trying out or a test that writes content changes the copy,
not the live site.

> **For now:** Vercel's **Development** environment still gets the production database variables
> from the Neon integration (see [pending on Vercel](#pending-on-vercel)), so `vercel env pull`
> writes production's `POSTGRES_URL` into `.env.local`. `.env.development.local` overrides it with
> the `dev` branch, and a guard stops local development if that override is missing.

## First time on a machine

```bash
vercel link
```

```bash
vercel env pull .env.local
```

Always pull **Development** (the default), never `--environment=production`.

Then create `.env.development.local` with the `dev` branch's pooled connection string (Neon,
**Connect**, branch `dev`, connection pooling on; or `neonctl connection-string dev --pooled`):

```bash
POSTGRES_URL="postgresql://…@ep-…-pooler…neon.tech/neondb?sslmode=require"
```

Next.js and the Payload CLI read `.env.development.local` before `.env.local` and keep its values,
and `vercel env pull` never touches it.

**The guard.** `src/payload.config.ts` throws at startup (`getLocalDatabaseProblem` in
`src/lib/localDatabaseGuard.ts`) when, outside production mode:

- `VERCEL_ENV=production`: `.env.local` was pulled from Production, or
- `POSTGRES_URL` is on the Neon integration's host (`POSTGRES_HOST`, `PGHOST`): production's
  database, with no `dev` override.

Production mode is not checked: `pnpm build` and `pnpm start` skip `.env.development.local` and
read production's database from `.env.local` (read only, since schema push is off). Use `pnpm dev`
for local work.

**Images:** the copied content's images live on the production Blob store, and its token is
Sensitive on Vercel, so `vercel env pull` can't fetch it. Copy it from the Blob store's page in
Vercel (**Storage**, the store, **.env.local** tab) into `.env.development.local` too:

```bash
BLOB_READ_WRITE_TOKEN="vercel_blob_rw_…"
```

Without it the app still runs, uploads go to `public/media` and the copied images don't load.

> **Careful:** with the token, local uploads go to the production store, and deleting a media item
> locally deletes its file from production too, while the production database still points at it.
> Previews share the store in the same way. Delete media only on the live admin. For the same
> reason `pnpm seed` and the dashboard's seed button refuse to run with the token anywhere but
> production (`src/lib/seedGuard.ts`).

## How it is set up (once per project)

**Done: the branch.** Neon (Vercel, **Storage**, the database, **Open in Neon**), **Branches**: a
branch named `dev` from `main`, with its data, never auto-deleted.

- **Its own password.** A child branch starts with its parent's role passwords. With the branch
  menu at the top left on `dev` (check it: a reset on `main` cuts production off), open **Roles**
  and reset the role's password. A reset applies to that branch only.

### Pending on Vercel

The Neon integration gives its variables to every environment it is connected to and can't point
one at another branch, so Development has to come off it. That is blocked: the project's
connection to the store can't be removed (**Store project connection not found**), it gets a new
id on every read, and the integration re-creates its variables on all three environments whenever
the store is read, undoing any edit to them. Once Vercel fixes the connection:

1. **Development off the integration.** In Vercel, **Storage**, the database, **Projects**, this
   project: **Remove Project Connection**, then **Connect Project** again with only **Production**
   and **Preview** under **Environments**, keeping the default variable prefix (the app reads
   `POSTGRES_URL`).
   - Under **Create database branch for deployment**, tick **Preview** only.
   - Redeploy the latest production deployment and open the site once to make sure it connects.
2. **Development on the branch.** Add the `dev` branch's pooled connection string as
   `POSTGRES_URL` for **Development** only (**Settings → Environment Variables**).
3. **Drop the override.** Pull again and remove `POSTGRES_URL` from `.env.development.local`.
   Update this page.

`PAYLOAD_SECRET`, `CRON_SECRET` and `PREVIEW_SECRET` stay as they are for Development.

## Fresh data

The branch keeps whatever you do to it. To start again from production's current content, open
the `dev` branch in Neon and choose **Reset from parent**. If the role's password comes back as
production's, reset it again on `dev` and update `POSTGRES_URL` in `.env.development.local`.

## Preview branches

**Pending** until the Vercel connection is fixed: for now previews share the production database.

Once **Create database branch for deployment** is on for Preview, every preview deployment gets a
Neon branch named `preview/<git branch>`, copied from production, and migrated by its own build
(`pnpm ci`). The integration never deletes these branches, and
Neon's free plan allows 10 per project, so once they are used up new previews fail. The workflow
`.github/workflows/delete-preview-branch.yml` deletes a pull request's branch when the PR is merged
or closed. It needs two settings in GitHub, under **Settings → Secrets and variables → Actions**:

- the variable `NEON_PROJECT_ID`: the Neon project's id (Neon, **Settings → General**)
- the secret `NEON_API_KEY`: a Neon API key (Neon, your account's **API keys**)

Without them the workflow does nothing. To delete old branches by hand, open **Branches** in Neon
and keep `main` and `dev`.

## Migrations

`push` is off (`src/payload.config.ts`): `pnpm dev` never changes the schema itself. After a schema
change, create the migration and run it on the `dev` branch:

```bash
pnpm migrate:create short-description
```

```bash
pnpm migrate
```

Each deployment migrates its own database: `main` for production, its own branch for a preview.

## Offline: Docker Postgres

Without internet or a Vercel login, use the Postgres in `docker-compose.yml` instead. Set
`POSTGRES_URL=postgresql://postgres@127.0.0.1:54320/mali_portfolio` in `.env`, and move
`.env.local` and `.env.development.local` aside (both override `.env`), then:

```bash
docker compose up -d postgres
```

```bash
pnpm migrate
```

```bash
pnpm seed
```

The seed fills the empty database with sample content and stores its images in `public/media`.
