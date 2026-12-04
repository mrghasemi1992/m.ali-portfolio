'use client'

import { useEffect } from 'react'

/**
 * Mounted once per page. Every element with `data-reveal` gets `.is-visible` the first time it
 * scrolls into view, and its children get a `--i` index for a staggered fade-up (see globals.css).
 */
export const RevealObserver = () => {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')

    elements.forEach((element) =>
      Array.from(element.children).forEach((child, index) =>
        (child as HTMLElement).style.setProperty('--i', String(Math.min(index, 8))),
      ),
    )

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }),
      { rootMargin: '0px 0px -12% 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return null
}
