import { Highlight } from '@/components/ui/Highlight'
import { MediaImage } from '@/components/ui/MediaImage'
import { resolveMedia } from '@/lib/media'
import type { HomePage, Partner } from '@/payload-types'

import styles from './styles.module.css'

interface PartnersProps {
  section: HomePage['partners']
  partners: Partner[]
}

const PartnerMark = ({ partner }: { partner: Partner }) => {
  const logo = resolveMedia(partner.logo)
  const mark = logo ? (
    <MediaImage
      alt={partner.name}
      className={styles.logo}
      media={logo}
      sizes="200px"
      style={partner.monochrome ? { filter: 'brightness(0) invert(1)' } : undefined}
    />
  ) : (
    <span className={styles.name}>{partner.name}</span>
  )

  return partner.url ? (
    <a className={styles.item} href={partner.url} rel="noopener noreferrer" target="_blank">
      {mark}
    </a>
  ) : (
    <span className={styles.item}>{mark}</span>
  )
}

/** "Collaborations & republished by" strip: an endless marquee of logos (or names). */
export const Partners = ({ section, partners }: PartnersProps) => {
  if (!section?.enabled || !partners.length) return null

  return (
    <div className={styles.strip}>
      <h2 className={styles.title}>
        <Highlight className={styles.strong} text={section.title} />
      </h2>
      <div className={styles.marquee}>
        {/* The list is rendered twice so the loop is seamless; the copy is hidden from assistive tech. */}
        <div className={styles.track}>
          {[0, 1].map((copy) => (
            <div aria-hidden={copy === 1 || undefined} className={styles.group} key={copy}>
              {partners.map((partner) => (
                <PartnerMark key={partner.id} partner={partner} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
