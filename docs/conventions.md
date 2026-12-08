# Conventions

Follow these everywhere. When existing code and this file disagree, fix one of them; don't add a third style.

## Language

- Code, identifiers, comments, commit messages and technical docs are in **English**.
- Everything a visitor or editor reads is **Persian**:
  - CMS content
  - admin labels and descriptions
  - `UI_TEXT`
  - validation messages
- Use the Persian letters «ی» and «ک», never the Arabic «ي» and «ك». Use a zero-width non-joiner
  (`‌`) where Persian needs one (`می‌شود`, `صفحه‌ی`).
- Numbers the code formats (number fields) go through `toPersianDigits()`, or `formatViews()` for
  view counts. Text fields (durations, years, follower counts) are shown as the editor typed them.

## Files and naming

| Thing                        | Convention                                                                                                                 |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| React component              | `PascalCase` folder with `index.tsx` and, if styled, `styles.module.css` (e.g. `ui/ReelCard/`)                             |
| Section-private client piece | Sibling file in the section folder, `PascalCase.tsx` (e.g. `sections/Graphics/GraphicsGallery.tsx`)                        |
| Collection / global          | `src/collections/<PascalCase>/index.ts` exporting `const <PascalCase>: CollectionConfig`                                   |
| Slugs                        | kebab-case plural for collections (`photo-categories`), kebab-case for globals (`home-page`)                               |
| Field names                  | camelCase English (`blurDataUrl`, `navLabel`). Write acronyms as words: `Url`, not `URL`, which keeps the DB columns clean |
| Hooks                        | Verb-first camelCase file named after the export (`generateBlurDataUrl.ts`)                                                |
| Helpers in `lib/`            | camelCase file, named exports, pure functions, no React and no Payload runtime import                                      |
| Constants                    | `SCREAMING_SNAKE_CASE` objects in `src/constants/`                                                                         |
| Types                        | `PascalCase`; `interface` for props and objects, `type` for unions                                                         |

- Use named exports only. The exceptions are files a framework loads by default export: Next route
  files (`page.tsx`, `layout.tsx`, `not-found.tsx`), `payload.config.ts` and admin components
  registered in it (`BeforeDashboard`).
- Import with the `@/` alias for anything outside the current folder; use relative paths for
  siblings.
- Import order:
  1. type imports
  2. external packages
  3. `@/` imports
  4. relative imports
  5. styles last

  Separate the groups with blank lines.

- Formatting is Prettier: single quotes, no semicolons, trailing commas, 100 columns. Run
  `pnpm format` and `pnpm lint` before committing.

## React and Next

- Use Server Components by default. Add `'use client'` only to the leaf that needs state, effects
  or browser APIs, and pass it plain serialisable props.
- Fetch page data only through `getHomeData()`. Components receive typed data from
  `@/payload-types` as props and never call Payload themselves.
- Render CMS images only with `<MediaImage>`. Always pass `sizes`. With `fill`, the parent must
  reserve space (`aspect-ratio` or fixed height). Use `priority` only above the fold.
- Make clickable portfolio items with `<MediaActionTrigger>` and a resolved action. Never
  hand-roll `<a>`/`<button>` logic for links versus videos.
- For a modal, use a native `<dialog>` (see `Lightbox`, `VideoPlayerProvider`). Don't build a
  custom overlay.
- A section component returns `null` when `!section?.enabled` or when it has no items.
- Section anchors come from `SECTION_IDS`. Fixed interface wording comes from `UI_TEXT`. Never
  hard-code either in a component.
- Turn null-safe Payload values into what a component needs with `populated()`/`resolveMedia()`
  from `@/lib/media`.
- Avoid `setState` inside effects. For scroll-driven numbers, write to the DOM in a ref (see
  `CountUp`).

## Styling

- `globals.css` holds only:
  - design tokens (`--bg`, `--accent`, `--r`, `--ease`, …)
  - the reset
  - shared primitives: `.wrap`, `.btn`, `.btn--primary`, `.btn--glass`, `.pill`, `.round`,
    `.card`, `.acc`
  - the reveal and reduced-motion rules

  Add a new global class only when three or more components need it.

- Everything else goes in the component's `styles.module.css`, with camelCase class names
  (`styles.reelGrid`).
- Use tokens instead of raw values for colour, radius, shadow and easing.
- The layout is RTL. Use logical properties (`margin-inline-start`, `inset-inline-end`,
  `padding-inline`) instead of left/right. Flip directional icons with care.
- Hover effects go inside `@media (hover: hover)`. Motion must respect `prefers-reduced-motion`;
  the global rule already neutralises transitions, so don't fight it with `!important`.
- Pass per-element custom properties with `cssVars({ '--i': index })` from `@/lib/cssVars`.

## Payload

- Every public collection uses `access: publicContentAccess` and `hooks: revalidateSiteHooks`.
  Every global uses `hooks.afterChange: [revalidateSiteAfterGlobalChange]`. Without the hook,
  edits won't show up on the site.
- Give every collection, field, option and tab a Persian `label`. Add `admin.description` where
  an editor could hesitate.
- Make the field that the UI cannot render without `required`. Optional fields must render
  gracefully when empty.
- Reuse the field factories (`sectionFields`, `clickActionField`) instead of copying fields.
- Keep option lists that the client imports in a Payload-free module (pattern:
  `collections/Graphics/types.ts`).
- After any schema change:
  1. `pnpm generate:types`
  2. `pnpm migrate:create <name>`
  3. Commit both the types and the migration.
  4. If you added an admin component, also run `pnpm generate:importmap`.

## Git

- Branches use the form `<type>/<short-kebab-description>`, e.g. `feat/v5-portfolio`,
  `fix/reel-card-width`, `docs/editor-guide`.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org/):
  `type(scope): imperative summary`.
  - **Types:** `feat`, `fix`, `refactor`, `style`, `perf`, `test`, `docs`, `build`, `ci`, `chore`.
  - **Scopes:** `web` (frontend), `cms` (collections, globals, admin), `seed`, `deps`, `db`
    (migrations), `config`.
  - A breaking change gets `!` after the type or scope and a `BREAKING CHANGE:` footer.
- Keep each commit to one logical change. Commit schema changes together with their migration and
  regenerated types.
- Never commit `.env`, `public/media/` or local editor and agent settings.
