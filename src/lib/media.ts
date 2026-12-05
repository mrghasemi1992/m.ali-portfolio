import type { Media } from '@/payload-types'

/**
 * Upload / relationship fields are typed `number | Doc` because they are only populated when
 * queried with enough `depth`. Returns the populated document, or `null` when it is missing.
 */
export const populated = <T extends { id: number }>(
  value: number | T | null | undefined,
): T | null => (value && typeof value === 'object' ? value : null)

/** Populated media document that actually has a file URL. */
export const resolveMedia = (value: number | Media | null | undefined): Media | null => {
  const media = populated(value)
  return media?.url ? media : null
}
