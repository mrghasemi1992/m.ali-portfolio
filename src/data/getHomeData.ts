import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

import { SITE_CACHE_TAG } from '@/lib/cache'
import { migrations } from '@/migrations'

/**
 * Loads everything the single-page site renders in one go.
 *
 * Cached under `SITE_CACHE_TAG`; Payload hooks expire it on every content change
 * (`src/hooks/revalidateSite.ts`), so the page is static yet always up to date.
 * `depth: 1` populates upload and relationship fields (media, photo category).
 */
const loadHomeData = async () => {
  const payload = await getPayload({ config })
  const list = { depth: 1, pagination: false, limit: 0 } as const

  const [
    settings,
    home,
    partners,
    personalReels,
    brandReels,
    videos,
    graphics,
    photos,
    photoCategories,
  ] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 1 }),
    payload.findGlobal({ slug: 'home-page', depth: 1 }),
    payload.find({ collection: 'partners', sort: '_order', ...list }),
    // Viral reels are ranked by views; brand reels keep the manual order from the admin.
    payload.find({
      collection: 'reels',
      where: { placement: { equals: 'personal' } },
      sort: '-views',
      ...list,
    }),
    payload.find({
      collection: 'reels',
      where: { placement: { equals: 'brand' } },
      sort: '_order',
      ...list,
    }),
    payload.find({ collection: 'videos', sort: '_order', ...list }),
    payload.find({ collection: 'graphics', sort: '_order', ...list }),
    payload.find({ collection: 'photos', sort: '_order', ...list }),
    payload.find({ collection: 'photo-categories', sort: '_order', ...list, depth: 0 }),
  ])

  return {
    settings,
    home,
    partners: partners.docs,
    personalReels: personalReels.docs,
    brandReels: brandReels.docs,
    videos: videos.docs,
    graphics: graphics.docs,
    photos: photos.docs,
    photoCategories: photoCategories.docs,
  }
}

export type HomeData = Awaited<ReturnType<typeof loadHomeData>>

// Migrations change the database without running the Payload hooks, and the cache outlives a
// deployment, so the latest migration is part of the key: data of an older schema is never reused.
export const getHomeData = unstable_cache(loadHomeData, ['home-data', migrations.at(-1)!.name], {
  tags: [SITE_CACHE_TAG],
})
