import { Highlight } from '../Highlight'

import styles from './styles.module.css'

interface SectionHeadingProps {
  eyebrow?: string | null
  title: string
  description?: string | null
  /** Inverted colours for dark panels (the photojournalism block). */
  tone?: 'default' | 'onPanel'
}

/** Centered section heading of the design: eyebrow pill, title with accent part, description. */
export const SectionHeading = ({
  eyebrow,
  title,
  description,
  tone = 'default',
}: SectionHeadingProps) => (
  <div className={styles.head} data-reveal data-tone={tone}>
    {eyebrow ? <span className={`pill ${styles.eyebrow}`}>{eyebrow}</span> : null}
    <h2 className={styles.title}>
      <Highlight className={styles.accent} text={title} />
    </h2>
    {description ? <p className={styles.description}>{description}</p> : null}
  </div>
)
