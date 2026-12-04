import type { ReactNode } from 'react'

import styles from './styles.module.css'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
}

/** Page section frame: anchor id (offset for the fixed header), max width and vertical rhythm. */
export const Section = ({ id, children, className }: SectionProps) => (
  <section className={`wrap ${styles.section} ${className ?? ''}`} id={id}>
    {children}
  </section>
)
