import { Icon, type IconName } from '@/components/ui/Icon'
import { SECTION_IDS } from '@/constants/sections'
import { UI_TEXT } from '@/constants/uiText'
import { type ContactLink, toContactDisplayValue, toContactHref } from '@/lib/contactLink'
import type { SiteSetting } from '@/payload-types'

import styles from './styles.module.css'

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

export const SiteFooter = ({ contact }: { contact: SiteSetting['contact'] }) => {
  const links = contact?.links ?? []

  return (
    <footer className={styles.footer} id={SECTION_IDS.contact}>
      <div className={`wrap ${styles.grid}`}>
        <h2 className={styles.title}>{contact?.title}</h2>
        {links.length ? (
          <nav aria-label={UI_TEXT.contactNav}>
            <ul className={styles.list}>
              {links.map((link) => {
                const href = toContactHref(link)
                const external = href.startsWith('http')
                return (
                  <li key={link.id ?? href}>
                    <a
                      className={styles.link}
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <span className={styles.icon}>
                        <Icon name={ICON_BY_TYPE[link.type]} />
                      </span>
                      <span className={styles.text}>
                        <span className={styles.label}>{link.label}</span>
                        <bdi className={styles.value} dir="ltr">
                          {toContactDisplayValue(link)}
                        </bdi>
                      </span>
                      <Icon className={styles.arrow} name="arrowUpLeft" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        ) : null}
      </div>
    </footer>
  )
}
