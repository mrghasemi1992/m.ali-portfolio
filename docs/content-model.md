# Content model

Everything visible on the site is stored in Payload. Repeating items live in **collections**.
One-off texts of the page live in two **globals**. Admin labels are Persian; slugs and field
names are English camelCase.

## Globals

### `home-page` (صفحه‌ی اصلی)

Each section of the page is a named tab, so its data is `home.<tab>`.

| Tab               | Fields                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `hero`            | `title`, `subtitle`, `lead`, `primaryCta {label, href}`, `secondaryCta {label, href}`, `portrait`                                          |
| `partners`        | `enabled`, `title`                                                                                                                         |
| `activities`      | section fields, `items[] {title, description, image}`, `timeline {title, subtitle, items[] {from, to, role, organization}}`                |
| `instagram`       | section fields, `profile {handle, url, avatar, bio, posts, followers, following}`, `highlight {value, unit, label}`, `buttonLabel`, `hint` |
| `brandReels`      | section fields                                                                                                                             |
| `videos`          | section fields                                                                                                                             |
| `graphics`        | section fields                                                                                                                             |
| `photojournalism` | section fields, `lightboxLabel`                                                                                                            |

**Section fields**, from `sectionFields()` in `src/fields/section.ts`:

| Field         | Meaning                                                                                            |
| ------------- | -------------------------------------------------------------------------------------------------- |
| `enabled`     | Show or hide the whole section. A hidden section also disappears from the header menu.             |
| `navLabel`    | Text of the section's link in the header menu. Leave it empty to keep the section out of the menu. |
| `eyebrow`     | The small pill above the title.                                                                    |
| `title`       | Required.                                                                                          |
| `description` | Text under the title.                                                                              |

### `site-settings` (تنظیمات سایت)

| Tab        | Fields                                                                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `identity` | `fullName`, `shortName` (menu logo), `role`                                                                                           |
| `contact`  | `title`, `links[] {type, label, url}`; `type` picks the icon: instagram, telegram, whatsapp, email, phone, linkedin, youtube, website |
| `seo`      | `title`, `description`, `image` (Open Graph); read by `generateMetadata` in the frontend layout                                       |

Without `seo.image`, the share preview is a generated card with `identity.fullName` and
`identity.role` (`/share-card.png`).

Email and phone links may be entered as a plain address or number. The footer adds `mailto:` or
`tel:` itself.

The footer shows each link's value under its label, derived from `url` by `toContactDisplayValue()`
(`src/lib/contactLink.ts`): `@handle` for Instagram, Telegram and YouTube profiles, the number for
phone and WhatsApp (`wa.me/…`), the bare address for email, and host plus path for everything else.

The header's small-screen menu also shows `hero.primaryCta` as a button.

## Collections

All portfolio collections are `orderable`: editors drag rows in the list view, and the site keeps
that order (`sort: '_order'`). The one exception is personal reels, which are sorted by views.

| Slug               | Admin label        | Key fields                                                                                                                   | Shown in                                 |
| ------------------ | ------------------ | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `partners`         | همکاری‌ها و بازنشر | `name` (required), `logo`, `monochrome` (default on), `url`                                                                  | Partners marquee                         |
| `reels`            | ریلزها             | `title`, `placement` (`personal` / `brand`), `brand` (brand only), `views`, `duration`, `cover`, `action`                    | Instagram rail, or Brand reels grid      |
| `videos`           | تیزرها و ویدیوها   | `title`, `client`, `duration`, `cover`, `action` (default `video`)                                                           | Videos grid (the first item is featured) |
| `graphics`         | کارهای گرافیکی     | `title`, `image`, `type` (poster, label, cover, packaging, post-template, identity, other), `client`, `tools`, `description` | Graphics masonry and lightbox            |
| `photos`           | عکس‌های خبری       | `title`, `image`, `category` (relationship to photo-categories), `outlet`, `year`, `caption`                                 | Photojournalism gallery                  |
| `photo-categories` | موضوع‌های عکس      | `title` (unique)                                                                                                             | Filter chips                             |
| `media`            | رسانه‌ها           | `alt`, `blurDataUrl` (generated, hidden), `focalPoint`; folders; image sizes `thumbnail` and `og`                            | Every image                              |
| `users`            | کاربران            | Payload auth                                                                                                                 | Admin only                               |

Notes:

- **Partners:** a partner without a logo is shown as its name in text. With `monochrome` on, the
  logo is drawn in solid white so every logo matches the dark design. Turn it off for a logo
  that only works in colour. Transparent PNG or SVG logos work best.
- **Reels:** `duration` is stored but the site doesn't show it (only videos show theirs).
  The personal reels' order comes from `views`. The first (most viewed) one gets the
  "پربازدیدترین" (most viewed) badge.
- **Graphics:** the list of types lives in `src/collections/Graphics/types.ts`. That file has no
  Payload imports, so client components can import it too.
- **Media:**
  - Only images are accepted (`image/*`). Videos are not uploaded to Media; they are linked through
    a click action.
  - The `blurDataUrl` field is filled automatically on upload.

## Click actions

`reels` and `videos` have an `action` group, built by `clickActionField()` in
`src/fields/clickAction.ts`:

| `action.type` | `action.url` example                                                | What a visitor gets                                                                            |
| ------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `link`        | `https://www.instagram.com/reel/…`                                  | Opens in a new tab. The label names the platform, e.g. «رفتن به اینستاگرام» (go to Instagram). |
| `video`       | `https://youtu.be/ID`, `/watch?v=`, `/shorts/`, `/embed/`, `/live/` | Plays in the site's own player (youtube-nocookie).                                             |
| `video`       | `https://….public.blob.vercel-storage.com/x.mp4`                    | Plays in the site's own player (`<video>`).                                                    |

- **Source detection** (`getVideoSource`): the address decides how a video plays. It is either a
  YouTube URL with a valid 11-character video id, or a direct file whose path ends in `.mp4`,
  `.webm`, `.mov` or `.m4v`.
- **Admin validation** (`validateUrl`): a video must pass `getVideoSource`; a link must be an
  `http(s)` URL.
- **Rendering:**
  1. `resolveMediaAction()` in `src/lib/mediaAction.ts` turns the stored value into
     `{ kind: 'link', href, platform } | { kind: 'video', source } | null`.
  2. `<MediaActionTrigger>` renders that result.
  3. An invalid or empty action renders the card as a plain, non-clickable element.
- **Defaults:** reels start as `link`, because viral reels point to Instagram. Videos start as
  `video`, because teasers play in the site's player.
- **Preview image:** every clickable item has a required cover image (`cover`). It is the card
  image, and the player shows it while the video loads.

### Hosting a video on Vercel Blob

1. In the Vercel dashboard, open the project's Storage tab and upload the file to the Blob store.
   Prefer MP4 (H.264/AAC) for compatibility, at 1080p or lower, compressed for the web.
2. Copy the public URL, ending in `.public.blob.vercel-storage.com/…mp4`.
3. In the admin, set the item's click action to «ویدیو» (video) and paste the URL.

## Highlighted words in headings

Headings mark their accent-coloured part with asterisks: `کارهایی که *دیده شدند*` (the part
between the asterisks is the accent). `parseHighlight()` in `src/lib/highlight.ts` splits the
text, and `<Highlight>` renders the marked part with the `.acc` colour. Admin fields that support
this show `HIGHLIGHT_HINT` as their description.
