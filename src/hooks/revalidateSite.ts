import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

import { revalidateTag } from 'next/cache'

import { SITE_CACHE_TAG } from '@/lib/cache'

/**
 * Expires the cached site data so the next visit renders fresh content.
 * Skipped when `req.context.disableRevalidate` is set (e.g. while seeding)
 * or when running outside of Next.js (CLI scripts), where `revalidateTag` throws.
 */
export const revalidateSite = (req: PayloadRequest, reason: string): void => {
  if (req.context.disableRevalidate) return

  try {
    revalidateTag(SITE_CACHE_TAG, { expire: 0 })
    req.payload.logger.info(`Revalidated site cache (${reason})`)
  } catch {
    // Not inside a Next.js request (e.g. `payload run`): nothing to revalidate.
  }
}

export const revalidateSiteAfterChange: CollectionAfterChangeHook = ({ collection, doc, req }) => {
  revalidateSite(req, `${collection.slug} changed`)
  return doc
}

export const revalidateSiteAfterDelete: CollectionAfterDeleteHook = ({ collection, doc, req }) => {
  revalidateSite(req, `${collection.slug} deleted`)
  return doc
}

export const revalidateSiteAfterGlobalChange: GlobalAfterChangeHook = ({ doc, global, req }) => {
  revalidateSite(req, `${global.slug} changed`)
  return doc
}

/** Spread into a collection config: `hooks: { ...revalidateSiteHooks }`. */
export const revalidateSiteHooks = {
  afterChange: [revalidateSiteAfterChange],
  afterDelete: [revalidateSiteAfterDelete],
}
