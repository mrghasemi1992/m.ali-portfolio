'use client'

import { type ReactNode, useEffect, useRef } from 'react'

import styles from './styles.module.css'

/**
 * Right half of the hero card. Fades the portrait in once loaded and, on desktop with a mouse,
 * shifts it slightly with the pointer (writes `--mx` between -1 and 1).
 */
export const HeroStage = ({ children }: { children: ReactNode }) => {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    const card = stage?.parentElement
    if (!stage || !card) return

    requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add(styles.isIn!)))

    const canParallax = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (min-width: 901px) and (prefers-reduced-motion: no-preference)',
    ).matches
    if (!canParallax) return

    const onMove = (event: PointerEvent) => {
      const box = card.getBoundingClientRect()
      stage.style.setProperty('--mx', (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3))
    }
    const onLeave = () => stage.style.setProperty('--mx', '0')

    card.addEventListener('pointermove', onMove)
    card.addEventListener('pointerleave', onLeave)
    return () => {
      card.removeEventListener('pointermove', onMove)
      card.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div className={styles.stage} ref={stageRef}>
      <div aria-hidden="true" className={styles.back}>
        <span className={styles.glow} />
      </div>
      {children}
    </div>
  )
}
