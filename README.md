# Mohammad Ali Ghasemi: portfolio

A single-page portfolio site (design **v5**: dark, RTL, Persian) whose content is all editable in
the **Payload CMS** admin panel.

- **Frontend:** Next.js 16 (App Router) + React 19, Dana font, CSS Modules
- **CMS and API:** Payload 3 inside the same Next app (`/admin`)
- **Database:** Postgres (local: Docker; production: Neon on Vercel)
- **Files:** Vercel Blob (local: the `public/media` folder)

Every reel and video has a **click action**: it either opens a link in a new tab (an Instagram
post, for example) or plays the video in the **in-site player** (a video file on Vercel Blob or a
YouTube link).

Which part of the admin edits each section of the page is listed in the
[editor guide](docs/editor-guide.md) (Persian) and, field by field, in the
[content model](docs/content-model.md).

## Quick start (local development)

Prerequisites: Node 24 (or 22.23.5+), pnpm 12, Docker (or any other Postgres).

```bash
cp .env.example .env
```

```bash
docker compose up -d postgres
```

```bash
pnpm install
```

```bash
pnpm migrate
```

```bash
pnpm dev
```

Then open `http://localhost:3000/admin`, create the first admin user and press the
**«ساخت محتوای نمونه»** (create sample content) button on the dashboard, or run `pnpm seed`. The
site is at `http://localhost:3000`.

> In `.env`, set `PAYLOAD_SECRET` to a long random string. Leave `BLOB_READ_WRITE_TOKEN` empty
> locally so uploads are stored in `public/media`.

## Common commands

| Command                        | What it does                                            |
| ------------------------------ | ------------------------------------------------------- |
| `pnpm dev`                     | Development server                                      |
| `pnpm build` / `pnpm start`    | Production build and start                              |
| `pnpm lint` / `pnpm typecheck` | Code checks                                             |
| `pnpm format`                  | Format with Prettier                                    |
| `pnpm test:int`                | Unit tests (Vitest)                                     |
| `pnpm test:e2e`                | Browser tests (Playwright)                              |
| `pnpm seed`                    | Replace all content with the v5 sample content          |
| `pnpm generate:types`          | Regenerate `src/payload-types.ts` after a schema change |
| `pnpm migrate:create <name>`   | Create a migration after a schema change                |
| `pnpm migrate`                 | Run migrations                                          |

## Documentation

- [Editor guide](docs/editor-guide.md) (Persian, for the site's content editor)
- [Architecture](docs/architecture.md): project structure, data flow, caching and revalidation
- [Content model](docs/content-model.md): collections, globals and click actions
- [Conventions](docs/conventions.md): coding, styling and git conventions
- [Development recipes](docs/development.md): adding sections and collections, migrations, seed,
  tests
- [Deployment](docs/deployment.md): deploying to Vercel (Neon + Blob)
- [AGENTS.md](AGENTS.md): condensed rules for AI agents

The README and technical docs are in English. The editor guide is in Persian, like the admin panel
it describes.
