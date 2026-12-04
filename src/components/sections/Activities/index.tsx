import { MediaImage } from '@/components/ui/MediaImage'
import { Rail } from '@/components/ui/Rail'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SECTION_IDS } from '@/constants/sections'
import { UI_TEXT } from '@/constants/uiText'
import { stripHighlight } from '@/lib/highlight'
import { resolveMedia } from '@/lib/media'
import type { HomePage } from '@/payload-types'

import styles from './styles.module.css'

/** What I do: intro text, a carousel of activity cards and the work-history timeline. */
export const Activities = ({ section }: { section: HomePage['activities'] }) => {
  if (!section?.enabled) return null
  const items = section.items ?? []
  const timeline = section.timeline

  return (
    <Section id={SECTION_IDS.activities}>
      <SectionHeading eyebrow={section.eyebrow} title={section.title} />
      {section.description ? <p className={styles.intro}>{section.description}</p> : null}

      {items.length ? (
        <Rail label={stripHighlight(section.title)}>
          {items.map((item) => {
            const image = resolveMedia(item.image)
            return (
              <article className={`card ${styles.card}`} key={item.id}>
                <div className={styles.photo}>
                  {image ? (
                    <MediaImage
                      className={styles.image}
                      fill
                      media={image}
                      sizes="(max-width: 900px) 80vw, 330px"
                    />
                  ) : null}
                  <span className={`pill ${styles.tag}`}>{item.title}</span>
                </div>
                <h3>{item.title}</h3>
                {item.description ? <p>{item.description}</p> : null}
              </article>
            )
          })}
        </Rail>
      ) : null}

      {timeline?.items?.length ? (
        <div className={`card ${styles.timeline}`} data-reveal>
          <h3>
            {timeline.title}
            {timeline.subtitle ? <small>{timeline.subtitle}</small> : null}
          </h3>
          <ol className={styles.history}>
            {timeline.items.map((entry) => (
              <li key={entry.id}>
                <span className={styles.years}>{UI_TEXT.timelineRange(entry.from, entry.to)}</span>
                <span className={styles.role}>{entry.role}</span>
                {entry.organization ? (
                  <span className={styles.organization}>{entry.organization}</span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </Section>
  )
}
