import { MediaActionTrigger } from '@/components/player/MediaActionTrigger'
import { UI_TEXT } from '@/constants/uiText'
import { formatViews } from '@/lib/format'
import { resolveMedia } from '@/lib/media'
import { resolveMediaAction } from '@/lib/mediaAction'
import type { Reel } from '@/payload-types'

import { Icon } from '../Icon'
import { MediaImage } from '../MediaImage'
import { getMediaSrc } from '../MediaImage/getMediaSrc'

import styles from './styles.module.css'

interface ReelCardProps {
  reel: Reel
  /** Badge in the top corner, e.g. "پربازدیدترین". */
  badge?: string
  /** Show the brand chip above the title (brand reels). */
  showBrand?: boolean
  /** Fixed width inside a rail, or fluid inside a grid. */
  layout?: 'rail' | 'grid'
  sizes: string
}

/** Vertical 9:16 reel card: cover, view count, title; opens a link or the in-site player. */
export const ReelCard = ({ reel, badge, showBrand, layout = 'rail', sizes }: ReelCardProps) => {
  const cover = resolveMedia(reel.cover)
  const action = resolveMediaAction(reel.action)
  const views = formatViews(reel.views)
  const hoverLabel = !action
    ? null
    : action.kind === 'video'
      ? UI_TEXT.play
      : action.platform
        ? UI_TEXT.openOn(action.platform)
        : UI_TEXT.openLink

  return (
    <MediaActionTrigger
      action={action}
      ariaLabel={`${reel.title}، ${views} ${UI_TEXT.views}${hoverLabel ? `، ${hoverLabel}` : ''}`}
      className={styles.reel}
      orientation="portrait"
      poster={cover ? (getMediaSrc(cover) ?? undefined) : undefined}
      title={reel.title}
    >
      <span className={styles.frame} data-layout={layout}>
        {cover ? <MediaImage className={styles.cover} fill media={cover} sizes={sizes} /> : null}
        <span className={styles.views}>
          <Icon name="eye" />
          {views}
        </span>
        {badge ? <span className={styles.badge}>{badge}</span> : null}
        {hoverLabel ? (
          <span aria-hidden="true" className={styles.hover}>
            {action?.kind === 'video' ? <Icon name="play" /> : null}
            {hoverLabel}
            {action?.kind === 'link' ? <Icon name="external" /> : null}
          </span>
        ) : null}
        <span className={styles.info}>
          {showBrand && reel.brand ? <span className={styles.brand}>{reel.brand}</span> : null}
          <b>{reel.title}</b>
        </span>
      </span>
    </MediaActionTrigger>
  )
}
