'use client'

import type { ReactNode } from 'react'

import type { MediaAction } from '@/lib/mediaAction'

import { type PlayRequest, usePlayVideo } from '../VideoPlayerProvider'

interface MediaActionTriggerProps {
  action: MediaAction | null
  title: string
  orientation: PlayRequest['orientation']
  poster?: string
  className?: string
  ariaLabel: string
  children: ReactNode
}

/**
 * Clickable wrapper of a portfolio card. Renders a real link (new tab) for `link` actions and a
 * button that opens the site's video player for `video` actions, so both stay accessible.
 * Without an action it renders a plain, non-interactive block.
 */
export const MediaActionTrigger = ({
  action,
  title,
  orientation,
  poster,
  className,
  ariaLabel,
  children,
}: MediaActionTriggerProps) => {
  const play = usePlayVideo()

  if (!action) return <div className={className}>{children}</div>

  if (action.kind === 'link') {
    return (
      <a
        aria-label={ariaLabel}
        className={className}
        href={action.href}
        rel="noopener noreferrer"
        target="_blank"
      >
        {children}
      </a>
    )
  }

  return (
    <button
      aria-haspopup="dialog"
      aria-label={ariaLabel}
      className={className}
      onClick={() => play({ title, source: action.source, orientation, poster })}
      type="button"
    >
      {children}
    </button>
  )
}
