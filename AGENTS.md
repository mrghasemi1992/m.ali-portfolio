# Agent guide

A single-page Persian (RTL, dark) portfolio. Next.js 16 and Payload 3 run in one app, with Postgres
and Vercel Blob. Every visible text, image, link and video is editable in Payload.

Read before changing code:

- [docs/architecture.md](docs/architecture.md): folder map, data flow, caching, player, images
- [docs/content-model.md](docs/content-model.md): collections, globals, click actions
- [docs/conventions.md](docs/conventions.md): naming, React, styling, Payload and git rules (binding)
- [docs/development.md](docs/development.md): recipes for new fields, sections and collections; migrations; tests
- [docs/local-development.md](docs/local-development.md): the `dev` database branch, preview branches, Blob locally
- [docs/deployment.md](docs/deployment.md): Vercel setup (Neon, Blob, environment variables)

## Commands

Node 24 and pnpm 12.

```bash
pnpm dev                 # http://localhost:3000, admin at /admin
pnpm lint && pnpm typecheck && pnpm test:int && pnpm build   # must all pass before you finish
pnpm generate:types      # after any schema change
pnpm migrate:create <n>  # after any schema change; commit the migration
pnpm migrate             # then run it locally: schema push is off
pnpm seed                # DESTRUCTIVE: replaces all portfolio content with v5 sample content
                         # (refuses with a Blob token outside production: shared store)
```

## Rules

1. **Data:**
   - The page gets data only from `getHomeData()` (`src/data/getHomeData.ts`).
   - Components receive typed props from `@/payload-types` and never query Payload themselves.
2. **Revalidation:**
   - Every collection uses `access: publicContentAccess` and `hooks: revalidateSiteHooks`.
   - Every global uses `revalidateSiteAfterGlobalChange`.
   - Without these hooks, edits never reach the cached page.
3. **Images:** render CMS images only with `<MediaImage>` (blur placeholder, stored dimensions,
   no CLS). Always pass `sizes`.
4. **Clickable items:** store them with `clickActionField()` and render them with
   `resolveMediaAction()` and `<MediaActionTrigger>`. Links open in a new tab; YouTube and file
   videos play in the in-app `<dialog>` player.
5. **Server first:** `'use client'` goes only on small leaf components. Modals are native
   `<dialog>`.
6. **Text locations:**
   - Visitor-facing fixed wording goes in `UI_TEXT`. Section anchors go in `SECTION_IDS`.
   - Everything else visitors read comes from the CMS. Don't hard-code Persian copy in
     components.
   - Admin labels are Persian. Code, comments and commits are English.
7. **Styling:**
   - CSS Module per component; tokens and the few primitives live in `globals.css`.
   - Use logical (RTL-safe) properties. Hover styles go in `@media (hover: hover)`. Respect
     reduced motion.
   - No Tailwind or UI kits.
8. **Schema changes:** field change, then `generate:types`, then `migrate:create`, then update the
   seed content. Commit all of it together. Field names are camelCase; acronyms are written as
   words (`blurDataUrl`).
9. **Option lists:** keep option lists that client code imports Payload-free (see
   `collections/Graphics/types.ts`).
10. **Dependencies:** keep `sharp` pinned to the version Next uses. Don't add dependencies without
    a reason; the user installs packages themselves.
11. **Git:**
    - Branches are `type/kebab-desc`. Commits are Conventional Commits (`feat(web): …`,
      `fix(cms): …`, `docs: …`).
    - Never commit `.env`, `public/media/` or `.claude/` local settings.
12. **Docs:** update the docs in `docs/` when you change behaviour they describe.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
