'use client'

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'

import { Icon } from '@/components/ui/Icon'
import { UI_TEXT } from '@/constants/uiText'
import type { VideoSource } from '@/lib/mediaAction'

import styles from './styles.module.css'

export interface PlayRequest {
  title: string
  source: VideoSource
  /** Frame shape: `portrait` for reels (9:16), `landscape` for horizontal videos (16:9). */
  orientation: 'portrait' | 'landscape'
  poster?: string
}

const VideoPlayerContext = createContext<((request: PlayRequest) => void) | null>(null)

/** Opens the site-wide video player. Must be used inside `<VideoPlayerProvider>`. */
export const usePlayVideo = () => {
  const play = useContext(VideoPlayerContext)
  if (!play) throw new Error('usePlayVideo must be used inside <VideoPlayerProvider>')
  return play
}

const youtubeEmbedUrl = (videoId: string) =>
  `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`

/**
 * One `<dialog>` shared by every playable item on the page. The native dialog gives us
 * focus trapping, `Esc` to close and the top layer for free. Closing unmounts the media,
 * which stops playback.
 */
export const VideoPlayerProvider = ({ children }: { children: ReactNode }) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState<PlayRequest | null>(null)

  const play = useCallback((request: PlayRequest) => setCurrent(request), [])
  const close = useCallback(() => dialogRef.current?.close(), [])

  useEffect(() => {
    if (current && !dialogRef.current?.open) dialogRef.current?.showModal()
  }, [current])

  return (
    <VideoPlayerContext.Provider value={play}>
      {children}
      <dialog
        aria-label={current?.title ?? UI_TEXT.videoPlayer}
        className={styles.dialog}
        data-orientation={current?.orientation}
        onClick={(event) => event.target === event.currentTarget && close()}
        onClose={() => setCurrent(null)}
        ref={dialogRef}
      >
        {current ? (
          <div className={styles.frame}>
            {current.source.type === 'youtube' ? (
              <iframe
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className={styles.media}
                src={youtubeEmbedUrl(current.source.videoId)}
                title={current.title}
              />
            ) : (
              <video
                autoPlay
                className={styles.media}
                controls
                playsInline
                poster={current.poster}
                src={current.source.src}
              />
            )}
          </div>
        ) : null}
        <div className={styles.bar}>
          <strong className={styles.title}>{current?.title}</strong>
          <button aria-label={UI_TEXT.close} className="round" onClick={close} type="button">
            <Icon name="close" />
          </button>
        </div>
      </dialog>
    </VideoPlayerContext.Provider>
  )
}
