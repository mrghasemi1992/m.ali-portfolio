import { describe, expect, it } from 'vitest'

import { type ContactLink, toContactDisplayValue, toContactHref } from '@/lib/contactLink'

describe('toContactHref', () => {
  it.each<[ContactLink['type'], string, string]>([
    ['email', 'hello@example.com', 'mailto:hello@example.com'],
    ['email', 'mailto:hello@example.com', 'mailto:hello@example.com'],
    ['phone', '0912 345 6789', 'tel:09123456789'],
    ['instagram', ' https://instagram.com/name ', 'https://instagram.com/name'],
  ])('%s %s → %s', (type, url, expected) => {
    expect(toContactHref({ type, url })).toBe(expected)
  })
})

describe('toContactDisplayValue', () => {
  it.each<[ContactLink['type'], string, string]>([
    ['email', 'hello@example.com', 'hello@example.com'],
    ['email', 'mailto:hello@example.com?subject=Hi', 'hello@example.com'],
    ['phone', 'tel:+989123456789', '+989123456789'],
    ['phone', '0912 345 6789', '0912 345 6789'],
    ['instagram', 'https://www.instagram.com/m.ali/', '@m.ali'],
    ['instagram', 'https://www.instagram.com/', 'instagram.com'],
    ['telegram', 'https://t.me/mali_design', '@mali_design'],
    ['telegram', 'https://t.me/+AbCdEf', 't.me/+AbCdEf'],
    ['youtube', 'https://youtube.com/@mali', '@mali'],
    ['youtube', 'https://youtube.com/channel/UC123', 'youtube.com/channel/UC123'],
    ['whatsapp', 'https://wa.me/989123456789', '+989123456789'],
    ['whatsapp', 'https://api.whatsapp.com/send?phone=989123456789', '+989123456789'],
    ['linkedin', 'https://www.linkedin.com/in/m-ali/', 'linkedin.com/in/m-ali'],
    ['website', 'https://mali.studio/?ref=footer', 'mali.studio'],
    ['website', 'not a url', 'not a url'],
  ])('%s %s → %s', (type, url, expected) => {
    expect(toContactDisplayValue({ type, url })).toBe(expected)
  })
})
