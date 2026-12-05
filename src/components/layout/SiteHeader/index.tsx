'use client'

import { useEffect, useRef, useState } from 'react'

import { Icon } from '@/components/ui/Icon'
import { SECTION_IDS } from '@/constants/sections'
import { UI_TEXT } from '@/constants/uiText'

import styles from './styles.module.css'

export interface NavItem {
  id: string
  label: string
}

interface SiteHeaderProps {
  shortName: string
  role: string
  fullName: string
  items: NavItem[]
  cta?: { label: string; href: string } | null
}

/** Fixed top bar: logo, section links with scroll-spy, and a drawer menu on small screens. */
export const SiteHeader = ({ shortName, role, fullName, items, cta }: SiteHeaderProps) => {
  const [activeId, setActiveId] = useState<string | null>(null)
  const drawerRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    items.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [items])

  const closeDrawer = () => drawerRef.current?.close()

  return (
    <header className={styles.nav}>
      <div className={`wrap ${styles.inner}`}>
        <a
          aria-label={`${fullName}، ${UI_TEXT.homeLink}`}
          className={styles.logo}
          href={`#${SECTION_IDS.top}`}
        >
          <b>{shortName}</b>
          <i aria-hidden="true" />
          <small>{role}</small>
        </a>

        {items.length ? (
          <nav aria-label={UI_TEXT.sectionsNav} className={styles.links}>
            {items.map(({ id, label }) => (
              <a aria-current={activeId === id ? 'true' : undefined} href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>
        ) : null}

        <div className={styles.end}>
          <button
            aria-haspopup="dialog"
            aria-label={UI_TEXT.menu}
            className={`round ${styles.menuButton}`}
            onClick={() => drawerRef.current?.showModal()}
            type="button"
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>

      <dialog
        aria-label={UI_TEXT.sectionsNav}
        className={styles.drawer}
        onClick={(event) => {
          const target = event.target as HTMLElement
          if (target === event.currentTarget || target.closest('a')) closeDrawer()
        }}
        ref={drawerRef}
      >
        <nav className={styles.drawerNav}>
          {items.map(({ id, label }) => (
            <a href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
          {cta?.label && cta.href ? (
            <a className={`btn btn--primary ${styles.drawerCta}`} href={cta.href}>
              {cta.label}
            </a>
          ) : null}
        </nav>
      </dialog>
    </header>
  )
}
