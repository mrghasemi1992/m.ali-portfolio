import type { Media } from '@/payload-types'

/**
 * URL of a media file. Local files (`/api/media/file/...`) stay relative so Next.js treats them
 * as local images; `updatedAt` is appended as a cache buster because a replaced file keeps its
 * URL. Vercel Blob URLs are absolute and unique per upload, so they are used as is.
 */
export const getMediaSrc = (media: Media): string | null => {
  if (!media.url) return null
  if (!media.url.startsWith('/')) return media.url

  return `${media.url}?v=${encodeURIComponent(media.updatedAt)}`
}
