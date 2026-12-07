/**
 * Click behaviour of a portfolio item (reel, video, ...).
 *
 * Stored in Payload as `{ type, url }` (see `src/fields/clickAction.ts`) and resolved here
 * into what the UI needs: either an external link that opens in a new tab or a video
 * that plays inside the site's own player.
 */

export type ClickActionType = 'link' | 'video'

export interface StoredClickAction {
  type?: ClickActionType | null
  url?: string | null
}

export type VideoSource = { type: 'youtube'; videoId: string } | { type: 'file'; src: string }

export type MediaAction =
  { kind: 'link'; href: string; platform: string | null } | { kind: 'video'; source: VideoSource }

const YOUTUBE_ID = /^[\w-]{11}$/

/** Extracts the video id from any common YouTube URL (watch, youtu.be, shorts, embed, live). */
export const getYouTubeId = (input: string): string | null => {
  let url: URL
  try {
    url = new URL(input.trim())
  } catch {
    return null
  }

  const host = url.hostname.replace(/^(www\.|m\.|music\.)/, '')
  let id: string | null = null

  if (host === 'youtu.be') {
    id = url.pathname.split('/')[1] ?? null
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const [, first, second] = url.pathname.split('/')
    if (first === 'watch') id = url.searchParams.get('v')
    else if (['shorts', 'embed', 'live', 'v'].includes(first ?? '')) id = second ?? null
  }

  return id && YOUTUBE_ID.test(id) ? id : null
}

export const isHttpUrl = (input: string): boolean => {
  try {
    const { protocol } = new URL(input.trim())
    return protocol === 'http:' || protocol === 'https:'
  } catch {
    return false
  }
}

const VIDEO_FILE_PATH = /\.(mp4|webm|mov|m4v)$/i

/**
 * What the site's player can play for this address: a YouTube video or a direct video file.
 * `null` for anything else, e.g. the web page of a video on another platform.
 */
export const getVideoSource = (input: string): VideoSource | null => {
  const url = input.trim()
  const videoId = getYouTubeId(url)
  if (videoId) return { type: 'youtube', videoId }

  return isHttpUrl(url) && VIDEO_FILE_PATH.test(new URL(url).pathname)
    ? { type: 'file', src: url }
    : null
}

const PLATFORMS: Array<[RegExp, string]> = [
  [/(^|\.)instagram\.com$/, 'Instagram'],
  [/(^|\.)(youtube\.com|youtu\.be)$/, 'YouTube'],
  [/(^|\.)aparat\.com$/, 'Aparat'],
  [/(^|\.)vimeo\.com$/, 'Vimeo'],
  [/(^|\.)tiktok\.com$/, 'TikTok'],
  [/(^|\.)(t\.me|telegram\.me)$/, 'Telegram'],
  [/(^|\.)linkedin\.com$/, 'LinkedIn'],
]

/** Human readable platform name for a link, e.g. `Instagram`; `null` when unknown. */
export const getPlatformLabel = (input: string): string | null => {
  try {
    const host = new URL(input).hostname.replace(/^www\./, '')
    return PLATFORMS.find(([pattern]) => pattern.test(host))?.[1] ?? null
  } catch {
    return null
  }
}

/** Turns the stored value into a UI model. Returns `null` when the item has no usable action. */
export const resolveMediaAction = (
  action: StoredClickAction | null | undefined,
): MediaAction | null => {
  const url = action?.url?.trim()
  if (!url) return null

  if (action?.type === 'video') {
    const source = getVideoSource(url)
    return source ? { kind: 'video', source } : null
  }

  return isHttpUrl(url) ? { kind: 'link', href: url, platform: getPlatformLabel(url) } : null
}
