import { describe, expect, it } from 'vitest'

import { getPlatformLabel, getYouTubeId, resolveMediaAction } from '@/lib/mediaAction'

describe('getYouTubeId', () => {
  it.each([
    ['https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://youtube.com/watch?v=dQw4w9WgXcQ&t=42s', 'dQw4w9WgXcQ'],
    ['https://youtu.be/dQw4w9WgXcQ?si=abc', 'dQw4w9WgXcQ'],
    ['https://www.youtube.com/shorts/dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://www.youtube.com/embed/dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://m.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://www.youtube.com/live/dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
  ])('reads the id from %s', (url, id) => {
    expect(getYouTubeId(url)).toBe(id)
  })

  it.each([
    'https://www.youtube.com/',
    'https://vimeo.com/123',
    'not a url',
    'https://youtu.be/short',
  ])('returns null for %s', (url) => {
    expect(getYouTubeId(url)).toBeNull()
  })
})

describe('getPlatformLabel', () => {
  it('names known platforms', () => {
    expect(getPlatformLabel('https://www.instagram.com/p/abc/')).toBe('Instagram')
    expect(getPlatformLabel('https://www.aparat.com/v/abc')).toBe('Aparat')
    expect(getPlatformLabel('https://youtu.be/dQw4w9WgXcQ')).toBe('YouTube')
  })

  it('returns null for unknown hosts', () => {
    expect(getPlatformLabel('https://example.com')).toBeNull()
  })
})

describe('resolveMediaAction', () => {
  it('turns a link into an external link with its platform', () => {
    expect(resolveMediaAction({ type: 'link', url: 'https://www.instagram.com/p/abc/' })).toEqual({
      kind: 'link',
      href: 'https://www.instagram.com/p/abc/',
      platform: 'Instagram',
    })
  })

  it('turns a YouTube URL into an in-site video', () => {
    expect(resolveMediaAction({ type: 'youtube', url: 'https://youtu.be/dQw4w9WgXcQ' })).toEqual({
      kind: 'video',
      source: { type: 'youtube', videoId: 'dQw4w9WgXcQ' },
    })
  })

  it('turns a file URL into an in-site video', () => {
    const url = 'https://abc.public.blob.vercel-storage.com/teaser.mp4'
    expect(resolveMediaAction({ type: 'file', url })).toEqual({
      kind: 'video',
      source: { type: 'file', src: url },
    })
  })

  it('returns null for missing or invalid data', () => {
    expect(resolveMediaAction(null)).toBeNull()
    expect(resolveMediaAction({ type: 'link', url: '' })).toBeNull()
    expect(resolveMediaAction({ type: 'youtube', url: 'https://example.com' })).toBeNull()
    expect(resolveMediaAction({ type: 'file', url: 'teaser.mp4' })).toBeNull()
  })
})
