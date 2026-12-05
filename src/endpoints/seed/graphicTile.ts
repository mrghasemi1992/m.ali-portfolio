/**
 * Renders the placeholder "designed tiles" of design v5 (poster, label, cover, ...) into real
 * images, so the sample graphics in the CMS look like the design until real files are uploaded.
 * Seed-only code: it is never used by the website itself.
 */
import path from 'path'
import sharp, { type OverlayOptions } from 'sharp'
import { fileURLToPath } from 'url'

export type GraphicTileLayout = 'poster' | 'label' | 'cover' | 'square' | 'pack' | 'post'

export interface GraphicTileOptions {
  layout: GraphicTileLayout
  ratio: [number, number]
  bg: string
  fg: string
  big: string
  small: string
  /** Photo used inside the tile (any size, it is cropped to fit). */
  photo: Buffer
}

const WIDTH = 1200
const FONT_FILE = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../app/(frontend)/fonts/dana-variable.woff2',
)

/** Box in fractions of the canvas: [top, right, bottom, left], like CSS `inset`. */
type Inset = [number, number, number, number]

interface TextSpec {
  box: Inset
  align: 'right' | 'centre'
  /** Font sizes in fractions of the tile width (CSS `cqi` / 100). */
  big: number
  small: number
}

interface LayoutSpec {
  image: Inset
  imageShape: 'rect' | 'circle'
  imageRadius: number
  imageOpacity?: number
  overlayGradient?: boolean
  ring?: Inset
  text: TextSpec
}

const LAYOUTS: Record<GraphicTileLayout, LayoutSpec> = {
  poster: {
    image: [0.06, 0.06, 0.34, 0.06],
    imageShape: 'rect',
    imageRadius: 0.012,
    text: { box: [0.68, 0.07, 0.07, 0.07], align: 'right', big: 0.15, small: 0.055 },
  },
  label: {
    image: [0, 0, 0, 0],
    imageShape: 'rect',
    imageRadius: 0,
    imageOpacity: 0.25,
    ring: [0.18, 0.18, 0.18, 0.18],
    text: { box: [0.18, 0.2, 0.18, 0.2], align: 'centre', big: 0.13, small: 0.055 },
  },
  cover: {
    image: [0, 0, 0, 0],
    imageShape: 'rect',
    imageRadius: 0,
    overlayGradient: true,
    text: { box: [0.6, 0.08, 0.08, 0.08], align: 'right', big: 0.22, small: 0.06 },
  },
  square: {
    image: [0.22, 0.22, 0.22, 0.22],
    imageShape: 'circle',
    imageRadius: 0,
    text: { box: [0.8, 0.08, 0.05, 0.08], align: 'centre', big: 0.1, small: 0.05 },
  },
  pack: {
    image: [0.14, 0.44, 0.14, 0.08],
    imageShape: 'rect',
    imageRadius: 0.008,
    text: { box: [0.5, 0.07, 0.16, 0.58], align: 'right', big: 0.075, small: 0.035 },
  },
  post: {
    image: [0.08, 0.08, 0.08, 0.46],
    imageShape: 'rect',
    imageRadius: 0.01,
    text: { box: [0.55, 0.58, 0.09, 0.08], align: 'right', big: 0.09, small: 0.035 },
  },
}

const escapeMarkup = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const renderText = async (
  text: string,
  {
    color,
    size,
    weight,
    width,
    align,
  }: { color: string; size: number; weight: number; width: number; align: 'right' | 'centre' },
) =>
  sharp({
    text: {
      text: `<span foreground="${color}" weight="${weight}">${escapeMarkup(text)}</span>`,
      font: `Dana ${Math.round(size)}`,
      fontfile: FONT_FILE,
      width: Math.round(width),
      align,
      dpi: 72,
      rgba: true,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true })

export const renderGraphicTile = async ({
  layout,
  ratio,
  bg,
  fg,
  big,
  small,
  photo,
}: GraphicTileOptions): Promise<Buffer> => {
  const spec = LAYOUTS[layout]
  const width = WIDTH
  const height = Math.round((WIDTH * ratio[1]) / ratio[0])
  const layers: OverlayOptions[] = []

  // Photo
  const [top, right, bottom, left] = spec.image
  const imageBox = {
    left: Math.round(left * width),
    top: Math.round(top * height),
    width: Math.round(width * (1 - left - right)),
    height: Math.round(height * (1 - top - bottom)),
  }
  const size = spec.imageShape === 'circle' ? Math.min(imageBox.width, imageBox.height) : 0
  const photoWidth = size || imageBox.width
  const photoHeight = size || imageBox.height
  const radius = spec.imageShape === 'circle' ? size / 2 : spec.imageRadius * width
  const mask = Buffer.from(
    `<svg width="${photoWidth}" height="${photoHeight}"><rect width="100%" height="100%" rx="${radius}" ry="${radius}" fill="#fff" fill-opacity="${spec.imageOpacity ?? 1}"/></svg>`,
  )
  const photoLayer = await sharp(photo)
    .resize(photoWidth, photoHeight, { fit: 'cover' })
    .ensureAlpha()
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()
  layers.push({
    input: photoLayer,
    left: imageBox.left + Math.round((imageBox.width - photoWidth) / 2),
    top: imageBox.top + Math.round((imageBox.height - photoHeight) / 2),
  })

  if (spec.overlayGradient) {
    layers.push({
      input: Buffer.from(
        `<svg width="${width}" height="${height}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.75"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
      ),
      left: 0,
      top: 0,
    })
  }

  if (spec.ring) {
    const [rt, rr, rb, rl] = spec.ring
    const ringSize = Math.min(width * (1 - rl - rr), height * (1 - rt - rb))
    layers.push({
      input: Buffer.from(
        `<svg width="${width}" height="${height}"><circle cx="${width / 2}" cy="${height / 2}" r="${ringSize / 2 - 2}" fill="none" stroke="${fg}" stroke-width="4"/></svg>`,
      ),
      left: 0,
      top: 0,
    })
  }

  // Text block, anchored to the bottom of its box like the CSS original.
  const [tt, tr, tb, tl] = spec.text.box
  const boxWidth = width * (1 - tl - tr)
  const boxRight = width * (1 - tr)
  const boxBottom = height * (1 - tb)
  const bigText = await renderText(big, {
    color: fg,
    size: spec.text.big * width,
    weight: 900,
    width: boxWidth,
    align: spec.text.align,
  })
  const smallText = await renderText(small, {
    color: fg,
    size: spec.text.small * width,
    weight: 600,
    width: boxWidth,
    align: spec.text.align,
  })
  const gap = Math.round(spec.text.big * width * 0.2)
  const blockHeight = bigText.info.height + gap + smallText.info.height
  const centred = spec.text.align === 'centre'
  const blockTop =
    centred && layout === 'label'
      ? Math.round(tt * height + (height * (1 - tt - tb) - blockHeight) / 2)
      : Math.round(boxBottom - blockHeight)
  const xFor = (textWidth: number) =>
    Math.round(centred ? tl * width + (boxWidth - textWidth) / 2 : boxRight - textWidth)

  layers.push({ input: bigText.data, left: xFor(bigText.info.width), top: blockTop })
  layers.push({
    input: smallText.data,
    left: xFor(smallText.info.width),
    top: blockTop + bigText.info.height + gap,
  })

  return sharp({ create: { width, height, channels: 4, background: bg } })
    .composite(layers)
    .webp({ quality: 88 })
    .toBuffer()
}
