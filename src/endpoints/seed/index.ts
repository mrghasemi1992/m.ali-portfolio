import type { CollectionSlug, File, Payload, PayloadRequest } from 'payload'

import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

import { revalidateSite } from '@/hooks/revalidateSite'
import { getSeedBlockReason } from '@/lib/seedGuard'

import * as content from './content'
import { renderGraphicTile } from './graphicTile'

const dirname = path.dirname(fileURLToPath(import.meta.url))

/** Collections emptied before seeding, children before the documents they reference. */
const COLLECTIONS_TO_RESET: CollectionSlug[] = [
  'photos',
  'photo-categories',
  'graphics',
  'videos',
  'reels',
  'partners',
  'media',
]

const DOWNLOAD_CONCURRENCY = 6
const DOWNLOAD_RETRIES = 3

interface SeedArgs {
  payload: Payload
  req: PayloadRequest
}

/**
 * Replaces all site content with the sample content of design v5.
 * Run it from the admin dashboard button or with `pnpm seed`.
 */
export const seed = async ({ payload, req }: SeedArgs): Promise<void> => {
  const blockReason = getSeedBlockReason(process.env)
  if (blockReason) throw new Error(blockReason)

  // Revalidating after every single write would be wasteful; we revalidate once at the end.
  req.context.disableRevalidate = true
  const log = (message: string) => payload.logger.info(`[seed] ${message}`)

  log('Clearing collections…')
  for (const collection of COLLECTIONS_TO_RESET) {
    await payload.delete({ collection, where: { id: { exists: true } }, depth: 0, req })
  }

  log('Downloading placeholder images…')
  const images = await downloadPlaceholders(collectPlaceholders(), log)

  const createMedia = async (
    alt: string,
    buffer: Buffer,
    name: string,
    mimetype = 'image/webp',
  ) => {
    const file: File = { name, data: buffer, mimetype, size: buffer.length }
    const doc = await payload.create({ collection: 'media', data: { alt }, file, depth: 0, req })
    return doc.id
  }
  const mediaFor = (image: content.PlaceholderImage) =>
    createMedia(
      image.alt,
      images.get(placeholderUrl(image))!,
      `${image.seed}-${image.width}x${image.height}.webp`,
    )

  log('Creating media…')
  const portraitId = await createMedia(
    content.hero.portraitAlt,
    await fs.readFile(path.join(dirname, 'assets/hero-cutout.png')),
    'hero-portrait.png',
    'image/png',
  )
  const avatarId = await mediaFor(content.instagramSection.profile.avatar)
  const activityItems = []
  for (const { image, ...activity } of content.activities) {
    activityItems.push({ ...activity, image: await mediaFor(image) })
  }

  log('Creating partners…')
  for (const name of content.partners) {
    await payload.create({ collection: 'partners', data: { name }, depth: 0, req })
  }

  log('Creating reels…')
  for (const reel of content.personalReels) {
    await payload.create({
      collection: 'reels',
      depth: 0,
      req,
      data: {
        title: reel.title,
        placement: 'personal',
        views: reel.views,
        duration: reel.duration,
        cover: await mediaFor(reelCover(reel.seed, reel.title)),
        action: { type: 'link', url: content.INSTAGRAM_URL },
      },
    })
  }
  for (const reel of content.brandReels) {
    await payload.create({
      collection: 'reels',
      depth: 0,
      req,
      data: {
        title: reel.title,
        placement: 'brand',
        brand: reel.brand,
        views: reel.views,
        cover: await mediaFor(reelCover(reel.seed, reel.title)),
        action: { type: 'link', url: content.INSTAGRAM_URL },
      },
    })
  }

  log('Creating videos…')
  for (const [index, { seed: imageSeed, ...video }] of content.videos.entries()) {
    await payload.create({
      collection: 'videos',
      depth: 0,
      req,
      data: { ...video, cover: await mediaFor(videoCover(imageSeed, video.title, index)) },
    })
  }

  log('Rendering graphic tiles…')
  for (const { tile, ...graphic } of content.graphics) {
    const photo = images.get(placeholderUrl(graphicPhoto(tile.seed)))!
    const buffer = await renderGraphicTile({ ...tile, photo })
    await payload.create({
      collection: 'graphics',
      depth: 0,
      req,
      data: {
        ...graphic,
        tools: 'Photoshop',
        image: await createMedia(graphic.title, buffer, `graphic-${tile.seed}.webp`),
      },
    })
  }

  log('Creating photos…')
  const categoryIds = new Map<string, number>()
  for (const title of content.photoCategories) {
    const doc = await payload.create({
      collection: 'photo-categories',
      data: { title },
      depth: 0,
      req,
    })
    categoryIds.set(title, doc.id)
  }
  for (const { ratio, seed: imageSeed, category, ...photo } of content.photos) {
    await payload.create({
      collection: 'photos',
      depth: 0,
      req,
      data: {
        ...photo,
        category: categoryIds.get(category)!,
        image: await mediaFor(photoImage(imageSeed, photo.title, ratio)),
      },
    })
  }

  log('Updating globals…')
  await payload.updateGlobal({ slug: 'site-settings', depth: 0, req, data: content.siteSettings })
  const { portraitAlt: _portraitAlt, ...hero } = content.hero
  const { avatar: _avatar, ...profile } = content.instagramSection.profile
  await payload.updateGlobal({
    slug: 'home-page',
    depth: 0,
    req,
    data: {
      hero: { ...hero, portrait: portraitId },
      partners: content.partnersSection,
      activities: {
        ...content.activitiesSection,
        items: activityItems,
        timeline: content.timeline,
      },
      instagram: { ...content.instagramSection, profile: { ...profile, avatar: avatarId } },
      brandReels: content.brandReelsSection,
      videos: content.videosSection,
      graphics: content.graphicsSection,
      photojournalism: content.photojournalismSection,
    },
  })

  req.context.disableRevalidate = false
  revalidateSite(req, 'seed')
  log('Done.')
}

/* -------------------------------------------------------------------------- */
/* Placeholder images                                                          */
/* -------------------------------------------------------------------------- */

const reelCover = (seed: string, title: string) => ({ seed, width: 720, height: 1280, alt: title })
const videoCover = (seed: string, title: string, index: number) =>
  index === 0
    ? { seed, width: 1600, height: 900, alt: title }
    : { seed, width: 1280, height: 720, alt: title }
const graphicPhoto = (seed: string) => ({ seed, width: 1200, height: 1200, alt: '' })
const photoImage = (seed: string, title: string, [w, h]: [number, number]) =>
  w >= h
    ? { seed, width: 1800, height: Math.round((1800 * h) / w), alt: title }
    : { seed, width: 1400, height: Math.round((1400 * h) / w), alt: title }

const placeholderUrl = ({ seed, width, height }: content.PlaceholderImage) =>
  `https://picsum.photos/seed/${seed}/${width}/${height}.webp`

/** Every placeholder image the seed needs, so they can be downloaded in parallel up front. */
const collectPlaceholders = (): content.PlaceholderImage[] => [
  content.instagramSection.profile.avatar,
  ...content.activities.map((activity) => activity.image),
  ...content.personalReels.map((reel) => reelCover(reel.seed, reel.title)),
  ...content.brandReels.map((reel) => reelCover(reel.seed, reel.title)),
  ...content.videos.map((video, index) => videoCover(video.seed, video.title, index)),
  ...content.graphics.map((graphic) => graphicPhoto(graphic.tile.seed)),
  ...content.photos.map((photo) => photoImage(photo.seed, photo.title, photo.ratio)),
]

const fetchWithRetry = async (url: string): Promise<Buffer> => {
  let lastError: unknown
  for (let attempt = 1; attempt <= DOWNLOAD_RETRIES; attempt++) {
    try {
      const response = await fetch(url)
      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`)
      return Buffer.from(await response.arrayBuffer())
    } catch (error) {
      lastError = error
    }
  }
  throw new Error(`Could not download ${url}: ${String(lastError)}`)
}

const downloadPlaceholders = async (
  placeholders: content.PlaceholderImage[],
  log: (message: string) => void,
): Promise<Map<string, Buffer>> => {
  const urls = [...new Set(placeholders.map(placeholderUrl))]
  const results = new Map<string, Buffer>()
  let next = 0

  const worker = async () => {
    while (next < urls.length) {
      const url = urls[next++]!
      results.set(url, await fetchWithRetry(url))
      if (results.size % 10 === 0) log(`  ${results.size}/${urls.length} images`)
    }
  }

  await Promise.all(Array.from({ length: DOWNLOAD_CONCURRENCY }, worker))
  return results
}
