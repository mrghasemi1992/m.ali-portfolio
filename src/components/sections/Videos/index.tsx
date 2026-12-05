import { MediaActionTrigger } from '@/components/player/MediaActionTrigger'
import { Icon } from '@/components/ui/Icon'
import { MediaImage } from '@/components/ui/MediaImage'
import { getMediaSrc } from '@/components/ui/MediaImage/getMediaSrc'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SECTION_IDS } from '@/constants/sections'
import { UI_TEXT } from '@/constants/uiText'
import { resolveMedia } from '@/lib/media'
import { resolveMediaAction } from '@/lib/mediaAction'
import type { HomePage, Video } from '@/payload-types'

import styles from './styles.module.css'

interface VideosProps {
  section: HomePage['videos']
  videos: Video[]
}

/** Teasers and horizontal videos. The first one is featured (twice as large on desktop). */
export const Videos = ({ section, videos }: VideosProps) => {
  if (!section?.enabled || !videos.length) return null

  return (
    <Section id={SECTION_IDS.videos}>
      <SectionHeading
        description={section.description}
        eyebrow={section.eyebrow}
        title={section.title}
      />
      <div className={styles.grid}>
        {videos.map((video, index) => {
          const cover = resolveMedia(video.cover)
          const action = resolveMediaAction(video.action)
          const featured = index === 0
          const label =
            action?.kind === 'link'
              ? `${video.title}، ${action.platform ? UI_TEXT.openOn(action.platform) : UI_TEXT.openLink}`
              : `${video.title}، ${UI_TEXT.play}`

          return (
            <MediaActionTrigger
              action={action}
              ariaLabel={label}
              className={`card ${styles.video}`}
              key={video.id}
              orientation="landscape"
              poster={cover ? (getMediaSrc(cover) ?? undefined) : undefined}
              title={video.title}
            >
              <span className={styles.frame} data-featured={featured || undefined}>
                {cover ? (
                  <MediaImage
                    className={styles.cover}
                    fill
                    media={cover}
                    priority={false}
                    sizes={
                      featured
                        ? '(max-width: 900px) 100vw, 840px'
                        : '(max-width: 900px) 100vw, 420px'
                    }
                  />
                ) : null}
                <span aria-hidden="true" className={styles.play}>
                  <Icon name={action?.kind === 'link' ? 'external' : 'play'} />
                </span>
                {video.duration ? <span className={styles.duration}>{video.duration}</span> : null}
                {action?.kind === 'link' && action.platform ? (
                  <span className={styles.platform}>
                    {action.platform}
                    <Icon name="external" />
                  </span>
                ) : null}
              </span>
              <span className={styles.caption}>
                <b>{video.title}</b>
                {video.client ? <span>{video.client}</span> : null}
              </span>
            </MediaActionTrigger>
          )
        })}
      </div>
    </Section>
  )
}
