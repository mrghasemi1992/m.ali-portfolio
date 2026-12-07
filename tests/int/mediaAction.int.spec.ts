import { describe, expect, it } from 'vitest'

import {
  getPlatformLabel,
  getVideoSource,
  getYouTubeId,
  resolveMediaAction,
} from '@/lib/mediaAction'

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

describe('getVideoSource', () => {
  it.each([
    'https://example.com/clip.mp4',
    'https://example.com/clip.WEBM',
    'https://example.com/clip.mov?download=1',
    'https://example.com/clip.m4v',
  ])('plays %s as a file', (url) => {
    expect(getVideoSource(url)).toEqual({ type: 'file', src: url })
  })

  it.each([
    'https://www.aparat.com/v/abc',
    'https://www.instagram.com/reel/abc/',
    'https://www.youtube.com/@channel',
    'https://example.com/?file=clip.mp4',
    'ftp://example.com/clip.mp4',
  ])('cannot play %s', (url) => {
    expect(getVideoSource(url)).toBeNull()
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
    expect(resolveMediaAction({ type: 'video', url: 'https://youtu.be/dQw4w9WgXcQ' })).toEqual({
      kind: 'video',
      source: { type: 'youtube', videoId: 'dQw4w9WgXcQ' },
    })
  })

  it('turns a file URL into an in-site video', () => {
    const url = 'https://abc.public.blob.vercel-storage.com/teaser.mp4'
    expect(resolveMediaAction({ type: 'video', url })).toEqual({
      kind: 'video',
      source: { type: 'file', src: url },
    })
  })

  it('returns null for missing or invalid data', () => {
    expect(resolveMediaAction(null)).toBeNull()
    expect(resolveMediaAction({ type: 'link', url: '' })).toBeNull()
    expect(resolveMediaAction({ type: 'video', url: 'https://example.com' })).toBeNull()
    expect(resolveMediaAction({ type: 'video', url: 'teaser.mp4' })).toBeNull()
  })
})
