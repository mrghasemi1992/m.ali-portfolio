# Development recipes

See the [README](../README.md#quick-start-local-development) for first-time setup.

## Daily loop

```bash
pnpm dev
```

- Site: <http://localhost:3000>
- Admin: <http://localhost:3000/admin>
- Content edits revalidate the page immediately; refresh to see them.
- The local database is the Neon `dev` branch, a copy of production
  ([local development](local-development.md)).
- Schema push is off: after a schema change run `pnpm migrate:create <name>` and `pnpm migrate`
  before the dev server can use the new fields.

Before you push:

```bash
pnpm lint && pnpm typecheck && pnpm test:int && pnpm build
```

## Add a field to an existing section

1. Add the field to the right tab in `src/globals/HomePage/index.ts`, or to the right collection.
   Give it a Persian label.
2. Run `pnpm generate:types`. `src/payload-types.ts` now has the field.
3. Render it in the section component (`src/components/sections/<Section>/index.tsx`). It must
   work when the field is empty.
4. Add the sample value to `src/endpoints/seed/content.ts` so `pnpm seed` stays complete.
5. Run `pnpm migrate:create add-<field>`, then `pnpm migrate`, and commit the code, types and
   migration together.
6. If editors will use the field, describe it in the editor guide (`public/guide/index.html`,
   see [Editor guide](#editor-guide)).

## Add a new page section

1. **Anchor:** add an id to `SECTION_IDS` in `src/constants/sections.ts`.
2. **CMS texts:** add a named tab to the HomePage global, starting with
   `...sectionFields({ withNav: true })`.
3. **Items, if the section lists things:** create a collection, see the next recipe.
4. **Data:** load the items in `src/data/getHomeData.ts` (`sort: '_order'`, `depth: 1`) and add
   them to the returned object.
5. **Component:** create `src/components/sections/<Name>/index.tsx` and `styles.module.css`:
   - Return `null` when it is disabled or empty.
   - Wrap it in `<Section id={SECTION_IDS.x}>` and `<SectionHeading … />`.
   - Use `<MediaImage>` for images and `<MediaActionTrigger>` for clickable items.
   - Add `data-reveal` on lists for the scroll-in animation.
6. **Page:** render it in `src/app/(frontend)/page.tsx` in design order, and add it to
   `navCandidates` if it belongs in the header menu.
7. **Seed:** add sample content to the seed.
8. **Finish:** types, migration, an e2e assertion in `tests/e2e/frontend.e2e.spec.ts`.
9. **Editor guide:** add the section to the site map and section chapters of
   `public/guide/index.html`.

## Add a new collection

```ts
// src/collections/Awards/index.ts
import type { CollectionConfig } from 'payload'

import { publicContentAccess } from '@/access'
import { revalidateSiteHooks } from '@/hooks/revalidateSite'

export const Awards: CollectionConfig = {
  slug: 'awards',
  labels: { singular: 'جایزه', plural: 'جوایز' },
  access: publicContentAccess,
  orderable: true,
  admin: { group: 'نمونه‌کارها', useAsTitle: 'title' },
  hooks: revalidateSiteHooks,
  fields: [
    { name: 'title', type: 'text', label: 'عنوان', required: true },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'تصویر', required: true },
  ],
}
```

Then:

1. Register the collection in `payload.config.ts`.
2. Add it to `COLLECTIONS_TO_RESET` in the seed.
3. Run `pnpm generate:types`, `pnpm migrate:create add-awards` and `pnpm migrate`.

For a clickable item, add `clickActionField({ defaultType: 'link' })` and a required `cover`
upload.

## Migrations

- Migrations live in `src/migrations/` and are committed.
- Production runs them in the build command (`pnpm ci` = `payload migrate && pnpm build`).
- Create one after every schema change:

  ```bash
  pnpm migrate:create short-description
  ```

- Review the generated SQL before committing; renames show up as drop and add.
- To test from scratch, point `POSTGRES_URL` at an empty database and run `pnpm migrate`. The
  schema should come up with no prompts.
- Never edit or delete a migration that has already run in production; add a new one instead.
  This is why the history starts with two migrations:
  - `20261124_171550_initial` is the Payload website template's schema, applied in production
    before the portfolio existed.
  - `20261204_201057_v5_portfolio` drops that schema (keeping `payload_migrations`) and creates
    the portfolio schema.

  Both paths end in the same schema: an empty database runs both migrations, and the
  production database runs only the second.

## Seed and sample content

- `pnpm seed`, or the dashboard button, **deletes all portfolio collections and media** and loads
  the v5 sample content. Never run it against production data you want to keep.
- It refuses to run where a Blob token is set outside production (locally with the shared token,
  on previews): deleting the media there would delete production's files. Seed the offline Docker
  database instead ([local development](local-development.md#offline-docker-postgres)).
- `src/endpoints/seed/content.ts` holds all sample texts and items:
  - `INSTAGRAM_URL` is the link target for the sample reels.
  - `SAMPLE_VIDEO_URL` is a short CC0 clip used by the sample "file" videos until the real files
    are on Vercel Blob.
- Images:
  - Placeholder photos are downloaded from picsum.photos, so the seed needs internet.
  - The graphic tiles are rendered locally with sharp and the Dana font (`graphicTile.ts`).
  - Text rendering may print a harmless `Fontconfig error` on macOS.
- The hero portrait comes from `src/endpoints/seed/assets/hero-cutout.png`.

## Editor guide

The Persian onboarding guide for content editors is one static page,
`public/guide/index.html`, served at `/guide/index.html` and linked from the admin dashboard
(`BeforeDashboard`). It quotes admin labels and Payload's Persian button names, so update it
whenever a label, tab or collection changes. It has no build step: inline CSS, the Dana font
copied next to it, and a light print layout for "Save as PDF".

`docs/editor-guide.pdf` is an export of it. Regenerate it after editing the page:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --print-to-pdf=docs/editor-guide.pdf "file://$PWD/public/guide/index.html"
```

## Tests

| Command         | What                                                                                                                                                                                                |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm test:int` | Vitest unit tests in `tests/int/` for pure helpers (`lib/mediaAction`, `lib/format`). Fast, no DB.                                                                                                  |
| `pnpm test:e2e` | Playwright tests in `tests/e2e/` against the dev server (started automatically, or reused if one is running) with seeded content: sections render, the player opens and closes, the lightbox works. |

Put new logic in `src/lib` as a pure function and unit-test it there. Use e2e only for
interaction.

## Troubleshooting

| Symptom                                          | Fix                                                                                       |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| Turbopack panic or stale types after big changes | `rm -rf .next`                                                                            |
| `/admin` hangs while compiling                   | Make sure `sharp` in `package.json` equals the version Next depends on (`pnpm why sharp`) |
| `pnpm i` fails with `ERR_PNPM_IGNORED_BUILDS`    | Allowed build scripts are listed in `pnpm-workspace.yaml` → `allowBuilds`                 |
| Uploaded image shows no blur                     | Uploaded before the hook existed; re-upload, or run the seed locally                      |
| Edit doesn't appear on the site                  | The collection or global is missing the revalidate hook                                   |
| `relation … does not exist` on start             | Run `pnpm migrate`                                                                        |
