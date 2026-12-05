/**
 * Every piece of CMS content on the public site is cached under this single tag.
 * Any change in Payload (collections, globals or media) revalidates it, see `src/hooks/revalidateSite.ts`.
 */
export const SITE_CACHE_TAG = 'site'
