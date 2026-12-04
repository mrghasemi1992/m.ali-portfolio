import { Icon, type IconName } from '@/components/ui/Icon'
import { SECTION_IDS } from '@/constants/sections'
import { UI_TEXT } from '@/constants/uiText'
import type { SiteSetting } from '@/payload-types'

import styles from './styles.module.css'

type ContactLink = NonNullable<NonNullable<SiteSetting['contact']>['links']>[number]

const ICON_BY_TYPE: Record<ContactLink['type'], IconName> = {
  instagram: 'instagram',
  telegram: 'telegram',
  whatsapp: 'whatsapp',
  email: 'mail',
  phone: 'phone',
  linkedin: 'linkedin',
  youtube: 'youtube',
  website: 'globe',
}

/** Editors may type a bare email address or phone number; turn it into a real link. */
const toHref = ({ type, url }: ContactLink): string => {
  const value = url.trim()
  if (type === 'email' && !value.startsWith('mailto:')) return `mailto:${value}`
  if (type === 'phone' && !value.startsWith('tel:')) return `tel:${value.replace(/\s/g, '')}`
  return value
}

export const SiteFooter = ({ contact }: { contact: SiteSetting['contact'] }) => {
  const links = contact?.links ?? []

  return (
    <footer className={styles.footer} id={SECTION_IDS.contact}>
      <div className={`wrap ${styles.row}`}>
        <h2 className={styles.title}>{contact?.title}</h2>
        {links.length ? (
          <nav aria-label={UI_TEXT.contactNav} className={styles.links}>
            {links.map((link) => {
              const href = toHref(link)
              const external = href.startsWith('http')
              return (
                <a
                  href={href}
                  key={link.id ?? href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <Icon name={ICON_BY_TYPE[link.type]} />
                  {link.label}
                </a>
              )
            })}
          </nav>
        ) : null}
      </div>
    </footer>
  )
}
