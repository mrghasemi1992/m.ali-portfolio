import path from 'node:path'
import sharp from 'sharp'

export const SHARE_CARD_SIZE = { width: 1200, height: 630 }

/** Chat apps often crop the card to its centre square, so the text stays inside it. */
const TEXT_WIDTH = 580
const GAP = 40
const RULE = { width: 72, height: 6 }

// The colours of `--bg`, `--ink-2`, `--accent` and `--text` in `globals.css`.
const COLORS = { background: '#0b0f16', name: '#f2f4f8', rule: '#7d97ff', role: '#a9b1bd' }

// A TTF copy of the site font: next to system fonts, as on Vercel, Pango skips the WOFF2 one.
// The family is the name stored in the file, not the CSS one.
// macOS ignores the file by default; preview locally with `PANGOCAIRO_BACKEND=fontconfig`.
const FONT_FILE = path.join(process.cwd(), 'src/app/(frontend)/share-card.png/dana-variable.ttf')
const FONT_FAMILY = 'DanaVF'

const escapeMarkup = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// `next/og` cannot shape Persian text, so the lines are drawn with sharp (Pango).
const renderLine = async (text: string, size: number, weight: number, color: string) => {
  const { data, info } = await sharp({
    text: {
      text: `<span foreground="${color}" weight="${weight}">${escapeMarkup(text)}</span>`,
      font: `${FONT_FAMILY} ${size}`,
      fontfile: FONT_FILE,
      width: TEXT_WIDTH,
      align: 'centre',
      dpi: 72,
      rgba: true,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true })

  return { input: data, width: info.width, height: info.height }
}

/** The social share image: the name and the role, centred on the site background. */
export const renderShareCard = async (name: string, role: string): Promise<Buffer> => {
  const rule = {
    input: await sharp({ create: { ...RULE, channels: 3, background: COLORS.rule } })
      .png()
      .toBuffer(),
    ...RULE,
  }
  const parts = [
    await renderLine(name, 78, 800, COLORS.name),
    rule,
    await renderLine(role, 38, 500, COLORS.role),
  ]

  const contentHeight = parts.reduce((sum, part) => sum + part.height, GAP * (parts.length - 1))
  let top = Math.round((SHARE_CARD_SIZE.height - contentHeight) / 2)

  const layers = parts.map((part) => {
    const layer = {
      input: part.input,
      top,
      left: Math.round((SHARE_CARD_SIZE.width - part.width) / 2),
    }
    top += part.height + GAP
    return layer
  })

  return sharp({ create: { ...SHARE_CARD_SIZE, channels: 3, background: COLORS.background } })
    .composite(layers)
    .png()
    .toBuffer()
}
