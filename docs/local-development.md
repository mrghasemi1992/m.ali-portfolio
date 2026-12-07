# Develop locally on a database branch

| Where              | Database                                                   |
| ------------------ | ---------------------------------------------------------- |
| Your machine       | The Neon `dev` branch, a copy of production                |
| Preview deployment | Its own branch, `preview/<git branch>`, copied from `main` |
| Production         | The Neon `main` branch                                     |

Local development never uses the production database. `pnpm dev`, `pnpm migrate`, `pnpm seed` and
anything else run on your machine use the `dev` branch, which you can change, break and reset.

So a mistaken seed, a migration you are trying out or a test that writes content changes a copy,
not the live site.

## First time on a machine

```bash
vercel link
```

```bash
vercel env pull .env.local
```

Always pull **Development** (the default), never `--environment=production`. Its `POSTGRES_URL` is
the `dev` branch's.

A `.env.development.local` file is optional, for values that only your machine should have (the
Blob token below). Next.js and the Payload CLI read it before `.env.local`, and `vercel env pull`
never touches it. Remove any `POSTGRES_URL` there, or it overrides the pulled one.

**The guard.** `src/payload.config.ts` throws at startup (`getLocalDatabaseProblem` in
`src/lib/localDatabaseGuard.ts`) when, outside production mode:

- `VERCEL_ENV=production`: `.env.local` was pulled from Production, or
- `POSTGRES_URL` is on the Neon integration's host (`POSTGRES_HOST`): the integration's database,
  not the `dev` branch.

Production mode is not checked. `pnpm build` and `pnpm start` skip `.env.development.local` and
read `.env.local`, so they use the `dev` branch too.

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

- **The `dev` branch.** Neon (Vercel, **Storage**, the database, **Open in Neon**), **Branches**: a
  branch named `dev` from `main`, with its data, never auto-deleted.
- **Its own password.** A child branch starts with its parent's role passwords. With the branch
  menu at the top left on `dev` (check it: a reset on `main` cuts production off), open **Roles**
  and reset the role's password. A reset applies to that branch only.
- **The integration.** Vercel, **Storage**, the database, **Connect to Project**:
  - **Environments:** **Production** and **Preview** only.
  - **Create database branch for deployment:** **Preview** only.
  - **Custom prefix:** `POSTGRES`, so the app finds `POSTGRES_URL`. The default, `STORAGE`, would
    not.
- **Development.** **Settings → Environment Variables**: `POSTGRES_URL` with the `dev` branch's
  pooled connection string, for **Development** only, of type **Config** so `vercel env pull` can
  read it.

## Fresh data

The branch keeps whatever you do to it. To start again from production's current content, open
the `dev` branch in Neon and choose **Reset from parent**. If the role's password comes back as
production's, reset it again on `dev`, update the Development `POSTGRES_URL` on Vercel and pull
again.

## Preview branches

Every preview deployment gets a Neon branch named `preview/<git branch>`, copied from production,
and migrated by its own build (`pnpm ci`). What you save in a preview's admin stays in that branch,
except media files: previews share the production Blob store, so don't delete media there.

The integration never deletes these branches, and Neon's free plan allows 10 per project, so once
they are used up new previews fail. The workflow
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

If `pnpm migrate` warns that you've run Payload in dev mode and data loss will occur, the database
still has the marker of an old schema push. Read the pending migrations (`pnpm payload
migrate:status`) before answering, and answer yes only on the `dev` branch or a local database.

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
