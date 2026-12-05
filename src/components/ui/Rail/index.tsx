'use client'

import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react'

import { UI_TEXT } from '@/constants/uiText'

import { Icon } from '../Icon'

import styles from './styles.module.css'

interface RailProps {
  children: ReactNode
  /** Rendered between the track and the arrow buttons (e.g. a hint). */
  footer?: ReactNode
  label: string
}

const GAP = 20

/**
 * Horizontal, snap-scrolling carousel (RTL aware) with previous / next buttons.
 * The buttons hide themselves when everything fits on screen.
 */
export const Rail = ({ children, footer, label }: RailProps) => {
  const trackRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState({ atStart: true, atEnd: false, scrollable: false })

  const sync = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const max = track.scrollWidth - track.clientWidth
    // In RTL `scrollLeft` goes from 0 down to -max.
    const position = Math.abs(track.scrollLeft)
    setState({ atStart: position < 4, atEnd: position > max - 4, scrollable: max > 4 })
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(track)
    return () => observer.disconnect()
  }, [sync])

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const step = (track.firstElementChild?.getBoundingClientRect().width ?? 300) + GAP
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // RTL: moving forward means scrolling towards negative `left`.
    track.scrollBy({ left: -direction * step, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <div className={styles.rail}>
      <div
        aria-label={label}
        className={styles.track}
        data-reveal
        onScroll={() => requestAnimationFrame(sync)}
        ref={trackRef}
        role="region"
        tabIndex={0}
      >
        {children}
      </div>
      {footer}
      {state.scrollable ? (
        <div className={styles.nav}>
          <button
            aria-label={UI_TEXT.previous}
            className="round"
            disabled={state.atStart}
            onClick={() => scroll(-1)}
            type="button"
          >
            <Icon name="chevronRight" />
          </button>
          <button
            aria-label={UI_TEXT.next}
            className="round"
            disabled={state.atEnd}
            onClick={() => scroll(1)}
            type="button"
          >
            <Icon name="chevronLeft" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
