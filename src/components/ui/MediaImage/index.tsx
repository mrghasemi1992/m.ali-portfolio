import type { CSSProperties } from 'react'

import NextImage from 'next/image'

import type { Media } from '@/payload-types'

import { getMediaSrc } from './getMediaSrc'

interface MediaImageProps {
  media: Media
  /** Fills the nearest positioned parent (the parent must reserve the space, e.g. with `aspect-ratio`). */
  fill?: boolean
  /** Required for responsive images: how wide the image renders at each breakpoint. */
  sizes: string
  /** Load immediately (above-the-fold images such as the hero portrait). */
  priority?: boolean
  alt?: string
  className?: string
  style?: CSSProperties
}

/**
 * The only way the site renders CMS images.
 *
 * - Reserves space via the stored `width`/`height` (or `fill` inside a sized box): no layout shift.
 * - Shows the tiny blurred placeholder generated on upload (`blurDataUrl`) until the file loads.
 * - Lets Next.js serve a resized, modern-format version (`sizes` decides which width).
 */
export const MediaImage = ({
  media,
  fill,
  sizes,
  priority,
  alt,
  className,
  style,
}: MediaImageProps) => {
  const src = getMediaSrc(media)
  if (!src) return null

  const isSvg = media.mimeType === 'image/svg+xml'
  const blur = media.blurDataUrl && !isSvg ? media.blurDataUrl : undefined

  return (
    <NextImage
      alt={alt ?? media.alt ?? ''}
      blurDataURL={blur}
      className={className}
      fill={fill}
      height={fill ? undefined : (media.height ?? undefined)}
      placeholder={blur ? 'blur' : 'empty'}
      priority={priority}
      sizes={sizes}
      src={src}
      style={style}
      unoptimized={isSvg}
      width={fill ? undefined : (media.width ?? undefined)}
    />
  )
}
