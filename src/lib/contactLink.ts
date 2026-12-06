import type { SiteSetting } from '@/payload-types'

export type ContactLink = NonNullable<NonNullable<SiteSetting['contact']>['links']>[number]

type LinkTarget = Pick<ContactLink, 'type' | 'url'>

/** Link types whose profile URL ends in a handle that reads best as `@handle`. */
const HANDLE_TYPES = new Set<ContactLink['type']>(['instagram', 'telegram', 'youtube'])

/** Editors may type a bare email address or phone number; turn it into a real link. */
export const toContactHref = ({ type, url }: LinkTarget): string => {
  const value = url.trim()
  if (type === 'email' && !value.startsWith('mailto:')) return `mailto:${value}`
  if (type === 'phone' && !value.startsWith('tel:')) return `tel:${value.replace(/\s/g, '')}`
  return value
}

/**
 * The value shown next to a contact link's label, derived from its URL: `@handle` for social
 * profiles, the bare address for email, the number for phone and WhatsApp, and the host plus path
 * for everything else. Falls back to the URL as entered when it can't be parsed.
 */
export const toContactDisplayValue = ({ type, url }: LinkTarget): string => {
  const value = url.trim()

  if (type === 'email') return value.replace(/^mailto:/i, '').split('?')[0] ?? value
  if (type === 'phone') return value.replace(/^tel:/i, '')

  let parsed: URL
  try {
    parsed = new URL(value)
  } catch {
    return value
  }

  const host = parsed.hostname.replace(/^www\./, '')
  const path = decodeURIComponent(parsed.pathname).replace(/^\/+|\/+$/g, '')

  if (type === 'whatsapp') {
    const phone = parsed.searchParams.get('phone') ?? (host === 'wa.me' ? path : '')
    if (/^\+?\d{6,}$/.test(phone)) return `+${phone.replace(/^\+/, '')}`
  }

  if (HANDLE_TYPES.has(type) && path && !path.includes('/') && !path.startsWith('+')) {
    return `@${path.replace(/^@/, '')}`
  }

  return path ? `${host}/${path}` : host
}
