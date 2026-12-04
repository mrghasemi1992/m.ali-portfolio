import { describe, expect, it } from 'vitest'

import { formatViews, toPersianDigits } from '@/lib/format'
import { parseHighlight, stripHighlight } from '@/lib/highlight'

describe('toPersianDigits', () => {
  it('replaces latin digits', () => {
    expect(toPersianDigits('1402 - 10M')).toBe('۱۴۰۲ - ۱۰M')
    expect(toPersianDigits(350)).toBe('۳۵۰')
  })
})

describe('formatViews', () => {
  it.each([
    [4200000, '۴٫۲M'],
    [10000000, '۱۰M'],
    [980000, '۹۸۰K'],
    [1500, '۱٫۵K'],
    [999, '۹۹۹'],
  ])('formats %d as %s', (views, expected) => {
    expect(formatViews(views)).toBe(expected)
  })
})

describe('parseHighlight', () => {
  it('splits the highlighted part', () => {
    expect(parseHighlight('ریلزهایی که برای *برندها* ساختم')).toEqual([
      { text: 'ریلزهایی که برای ', highlighted: false },
      { text: 'برندها', highlighted: true },
      { text: ' ساختم', highlighted: false },
    ])
  })

  it('keeps text without markers as is', () => {
    expect(parseHighlight('بدون تأکید')).toEqual([{ text: 'بدون تأکید', highlighted: false }])
    expect(parseHighlight(null)).toEqual([])
  })

  it('strips the markers', () => {
    expect(stripHighlight('کارهای *گرافیکی*')).toBe('کارهای گرافیکی')
  })
})
