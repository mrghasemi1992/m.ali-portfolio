'use client'

import { useEffect, useRef } from 'react'

import { UI_TEXT } from '@/constants/uiText'
import type { Media } from '@/payload-types'

import { Icon } from '../Icon'
import { MediaImage } from '../MediaImage'

import styles from './styles.module.css'

export interface LightboxItem {
  id: number | string
  image: Media
  title: string
  kindLabel: string
  caption?: string | null
  meta: Array<{ label: string; value: string | null | undefined }>
}

interface LightboxProps {
  items: LightboxItem[]
  /** Index of the open item, `null` when closed. */
  index: number | null
  onIndexChange: (index: number | null) => void
}

/**
 * Large view of an image with its details and previous / next navigation (arrow keys too).
 * Built on the native `<dialog>`: focus trap, `Esc` and top layer come for free.
 */
export const Lightbox = ({ items, index, onIndexChange }: LightboxProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const item = index === null ? null : items[index]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (item && !dialog.open) dialog.showModal()
    if (!item && dialog.open) dialog.close()
  }, [item])

  const step = (delta: number) => {
    if (index === null || !items.length) return
    onIndexChange((index + delta + items.length) % items.length)
  }

  return (
    <dialog
      aria-labelledby="lightbox-title"
      className={styles.dialog}
      onClick={(event) => event.target === event.currentTarget && onIndexChange(null)}
      onClose={() => onIndexChange(null)}
      onKeyDown={(event) => {
        // RTL: the left arrow moves forward.
        if (event.key === 'ArrowLeft') step(1)
        if (event.key === 'ArrowRight') step(-1)
      }}
      ref={dialogRef}
    >
      {item ? (
        <div className={styles.box}>
          <div className={styles.visual}>
            <MediaImage
              className={styles.image}
              key={item.id}
              media={item.image}
              sizes="(max-width: 900px) 100vw, 640px"
            />
          </div>
          <div className={styles.side}>
            <div className={styles.top}>
              <span className="pill">{item.kindLabel}</span>
              <button
                aria-label={UI_TEXT.close}
                autoFocus
                className="round"
                onClick={() => onIndexChange(null)}
                type="button"
              >
                <Icon name="close" />
              </button>
            </div>
            <h3 className={styles.title} id="lightbox-title">
              {item.title}
            </h3>
            {item.caption ? <p className={styles.caption}>{item.caption}</p> : null}
            <dl className={styles.meta}>
              {item.meta
                .filter((entry) => entry.value)
                .map((entry) => (
                  <div className={styles.metaRow} key={entry.label}>
                    <dt>{entry.label}</dt>
                    <dd>{entry.value}</dd>
                  </div>
                ))}
            </dl>
            {items.length > 1 ? (
              <div className={styles.pager}>
                <button className="btn btn--glass" onClick={() => step(-1)} type="button">
                  {UI_TEXT.previous}
                </button>
                <button className="btn btn--primary" onClick={() => step(1)} type="button">
                  {UI_TEXT.next}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
