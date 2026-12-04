import type { CollectionBeforeChangeHook } from 'payload'

import sharp from 'sharp'

/** Longest edge of the placeholder in pixels: tiny on purpose (~300 bytes as base64). */
const PLACEHOLDER_SIZE = 16

/**
 * Generates a tiny blurred version of every uploaded raster image and stores it as a data URL.
 * `next/image` shows it (`placeholder="blur"`) while the full image loads.
 *
 * Works for normal uploads (`req.file.data`) and for client uploads straight to Vercel Blob,
 * where Payload downloads the file to `req.file.tempFilePath` before processing it.
 */
export const generateBlurDataUrl: CollectionBeforeChangeHook = async ({ data, req }) => {
  const file = req.file
  if (!file || !file.mimetype?.startsWith('image/') || file.mimetype === 'image/svg+xml') {
    return data
  }

  const input = file.data?.length ? file.data : file.tempFilePath
  if (!input) return data

  try {
    const buffer = await sharp(input)
      .rotate()
      .resize(PLACEHOLDER_SIZE, PLACEHOLDER_SIZE, { fit: 'inside' })
      .webp({ quality: 40 })
      .toBuffer()

    return { ...data, blurDataUrl: `data:image/webp;base64,${buffer.toString('base64')}` }
  } catch (error) {
    req.payload.logger.warn({
      err: error,
      msg: `Could not create a blur placeholder for ${file.name}`,
    })
    return data
  }
}
