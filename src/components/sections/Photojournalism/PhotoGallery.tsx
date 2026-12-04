'use client'

import { useMemo, useState } from 'react'

import { Lightbox, type LightboxItem } from '@/components/ui/Lightbox'
import { MediaImage } from '@/components/ui/MediaImage'
import { UI_TEXT } from '@/constants/uiText'
import { cssVars } from '@/lib/cssVars'
import { populated, resolveMedia } from '@/lib/media'
import type { Photo, PhotoCategory } from '@/payload-types'

import styles from './styles.module.css'

interface PhotoGalleryProps {
  photos: Photo[]
  categories: PhotoCategory[]
  kindLabel: string
}

const categoryId = (photo: Photo) => populated(photo.category)?.id ?? photo.category

export const PhotoGallery = ({ photos, categories, kindLabel }: PhotoGalleryProps) => {
  // Only show chips for categories that actually have photos.
  const chips = useMemo(
    () =>
      categories.filter((category) => photos.some((photo) => categoryId(photo) === category.id)),
    [categories, photos],
  )
  const [activeId, setActiveId] = useState<number | undefined>(chips[0]?.id)
  const [hasFiltered, setHasFiltered] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const items = useMemo<LightboxItem[]>(
    () =>
      photos
        .filter((photo) => activeId === undefined || categoryId(photo) === activeId)
        .flatMap((photo) => {
          const image = resolveMedia(photo.image)
          if (!image) return []
          return [
            {
              id: photo.id,
              image,
              title: photo.title,
              kindLabel,
              caption: photo.caption,
              meta: [
                { label: UI_TEXT.photoOutlet, value: photo.outlet },
                { label: UI_TEXT.photoYear, value: photo.year },
              ],
            },
          ]
        }),
    [photos, activeId, kindLabel],
  )

  return (
    <>
      {chips.length > 1 ? (
        <div aria-label={UI_TEXT.photoFilter} className={styles.chips} role="group">
          {chips.map((category) => (
            <button
              aria-pressed={category.id === activeId}
              key={category.id}
              onClick={() => {
                setActiveId(category.id)
                setHasFiltered(true)
              }}
              type="button"
            >
              {category.title}
            </button>
          ))}
        </div>
      ) : null}

      {/* `key` remounts the grid on filter change so the pop-in animation replays. */}
      <div className={styles.grid} data-animate={hasFiltered || undefined} key={activeId}>
        {items.map((item, index) => (
          <button
            aria-haspopup="dialog"
            aria-label={`${item.title}، ${UI_TEXT.enlarge}`}
            className={styles.photo}
            key={item.id}
            onClick={() => setOpenIndex(index)}
            style={cssVars({ '--k': index })}
            type="button"
          >
            <MediaImage
              className={styles.image}
              fill
              media={item.image}
              sizes="(max-width: 900px) 50vw, 400px"
            />
            <span className={styles.caption}>
              <b>{item.title}</b>
              <small>
                {item.meta
                  .map((entry) => entry.value)
                  .filter(Boolean)
                  .join(' · ')}
              </small>
            </span>
          </button>
        ))}
      </div>

      <Lightbox index={openIndex} items={items} onIndexChange={setOpenIndex} />
    </>
  )
}
