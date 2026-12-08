import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { Analytics } from '@vercel/analytics/next'
import localFont from 'next/font/local'

import { VideoPlayerProvider } from '@/components/player/VideoPlayerProvider'
import { getHomeData } from '@/data/getHomeData'
import { resolveMedia } from '@/lib/media'
import { getServerSideURL } from '@/lib/url'

import './globals.css'
import { SHARE_CARD_SIZE } from './share-card.png/render'

const dana = localFont({
  src: './fonts/dana-variable.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-dana',
  fallback: ['Tahoma', 'sans-serif'],
})

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={dana.variable} dir="rtl" lang="fa">
      <head>
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        <link href="/apple-touch-icon.png" rel="apple-touch-icon" />
        {/* Without JavaScript, reveal-on-scroll content must still be visible. */}
        <noscript>
          <style>
            {'[data-reveal] > * { opacity: 1 !important; transform: none !important; }'}
          </style>
        </noscript>
      </head>
      <body>
        <VideoPlayerProvider>{children}</VideoPlayerProvider>
        <Analytics />
      </body>
    </html>
  )
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0f16',
}

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getHomeData()
  const { identity, seo } = settings
  const title = seo?.title || [identity?.fullName, identity?.role].filter(Boolean).join(' | ')
  const image = resolveMedia(seo?.image)
  // The query string changes with the text, so apps that cache by URL fetch the new card.
  const cardVersion = new URLSearchParams({
    name: identity?.fullName ?? '',
    role: identity?.role ?? '',
  })
  const ogImage = image?.sizes?.og?.url ?? image?.url ?? `/share-card.png?${cardVersion}`

  return {
    metadataBase: new URL(getServerSideURL()),
    title,
    description: seo?.description ?? undefined,
    openGraph: {
      type: 'website',
      locale: 'fa_IR',
      siteName: identity?.fullName ?? undefined,
      title,
      description: seo?.description ?? undefined,
      images: [{ url: ogImage, ...SHARE_CARD_SIZE, alt: title }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
