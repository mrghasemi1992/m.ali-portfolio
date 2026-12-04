'use client'

import { useMemo, useState } from 'react'

import { getGraphicTypeLabel } from '@/collections/Graphics/types'
import { Lightbox, type LightboxItem } from '@/components/ui/Lightbox'
import { MediaImage } from '@/components/ui/MediaImage'
import { UI_TEXT } from '@/constants/uiText'
import { resolveMedia } from '@/lib/media'
import type { Graphic } from '@/payload-types'

import styles from './styles.module.css'

export const GraphicsGallery = ({ graphics }: { graphics: Graphic[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const items = useMemo<LightboxItem[]>(
    () =>
      graphics.flatMap((graphic) => {
        const image = resolveMedia(graphic.image)
        if (!image) return []
        const type = getGraphicTypeLabel(graphic.type)
        return [
          {
            id: graphic.id,
            image,
            title: graphic.title,
            kindLabel: type,
            caption: graphic.description,
            meta: [
              { label: UI_TEXT.graphicClient, value: graphic.client },
              { label: UI_TEXT.graphicType, value: type },
              { label: UI_TEXT.graphicTools, value: graphic.tools },
            ],
          },
        ]
      }),
    [graphics],
  )

  return (
    <>
      <div className={styles.masonry}>
        {items.map((item, index) => (
          <button
            aria-haspopup="dialog"
            aria-label={`${item.title}، ${UI_TEXT.enlarge}`}
            className={styles.piece}
            key={item.id}
            onClick={() => setOpenIndex(index)}
            type="button"
          >
            <span className={styles.art}>
              <MediaImage
                className={styles.image}
                media={item.image}
                sizes="(max-width: 600px) 100vw, (max-width: 1080px) 50vw, 300px"
              />
            </span>
            <span className={styles.caption}>
              <b>{item.title}</b>
              {item.meta[0]?.value ? <span>{item.meta[0].value}</span> : null}
            </span>
          </button>
        ))}
      </div>
      <Lightbox index={openIndex} items={items} onIndexChange={setOpenIndex} />
    </>
  )
}
