'use client'

import { useEffect, useRef } from 'react'

import { toPersianDigits } from '@/lib/format'

const DURATION_MS = 1400

/**
 * Counts from 0 to `value` (ease-out) the first time it scrolls into view, in Persian digits.
 * The final value is server-rendered (no-JS / reduced motion); the animation writes to the DOM
 * directly instead of through React state, so it doesn't re-render 60 times a second.
 */
export const CountUp = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    element.textContent = toPersianDigits(0)

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      observer.disconnect()

      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / DURATION_MS)
        element.textContent = toPersianDigits(Math.round(value * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })

    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.textContent = toPersianDigits(value)
    }
  }, [value])

  return <span ref={ref}>{toPersianDigits(value)}</span>
}
