# Mohammad Ali Ghasemi: portfolio

A single-page portfolio site (design **v5**: dark, RTL, Persian) whose content is all editable in
the **Payload CMS** admin panel.

- **Frontend:** Next.js 16 (App Router) + React 19, Dana font, CSS Modules
- **CMS and API:** Payload 3 inside the same Next app (`/admin`)
- **Database:** Postgres: Neon on Vercel (production on `main`, local on a `dev` branch); Docker
  for offline work
- **Files:** Vercel Blob (without a token: the `public/media` folder)

Every reel and video has a **click action**: it either opens a link in a new tab (an Instagram
post, for example) or plays the video in the **in-site player** (a video file on Vercel Blob or a
YouTube link).

Which part of the admin edits each section of the page is listed in the
[editor guide](public/guide/index.html) (Persian; `/guide/index.html` on the site, PDF in
`docs/editor-guide.pdf`) and, field by field, in the
[content model](docs/content-model.md).

## Quick start (local development)

Prerequisites: Node 24 (or 22.23.5+), pnpm 12 and the Vercel CLI, logged in to the project's team.

```bash
pnpm install
```

```bash
vercel link
```

```bash
vercel env pull .env.local
```

Then put the Neon `dev` branch's `POSTGRES_URL` in `.env.development.local` (the pull still
writes production's; a guard refuses to start without the override):

```bash
pnpm dev
```

The site is at `http://localhost:3000` and the admin at `http://localhost:3000/admin`. Local
development runs on the Neon `dev` branch, a copy of production, never on production itself. To
see the copied images, put the Blob token in `.env.development.local` too. Details, and an offline
Docker setup with sample content: [local development](docs/local-development.md).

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

- [Editor guide](public/guide/index.html) (Persian, for the site's content editor; also served at
  `/guide/index.html` and exported to [PDF](docs/editor-guide.pdf))
- [Architecture](docs/architecture.md): project structure, data flow, caching and revalidation
- [Content model](docs/content-model.md): collections, globals and click actions
- [Conventions](docs/conventions.md): coding, styling and git conventions
- [Local development](docs/local-development.md): the `dev` database branch, preview branches,
  Blob locally, offline Docker setup
- [Development recipes](docs/development.md): adding sections and collections, migrations, seed,
  tests
- [Deployment](docs/deployment.md): deploying to Vercel (Neon + Blob)
- [AGENTS.md](AGENTS.md): condensed rules for AI agents

The README and technical docs are in English. The editor guide is in Persian, like the admin panel
it describes.
