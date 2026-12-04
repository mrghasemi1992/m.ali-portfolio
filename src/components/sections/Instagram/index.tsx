import { CountUp } from '@/components/ui/CountUp'
import { Icon } from '@/components/ui/Icon'
import { MediaImage } from '@/components/ui/MediaImage'
import { Rail } from '@/components/ui/Rail'
import { ReelCard } from '@/components/ui/ReelCard'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SECTION_IDS } from '@/constants/sections'
import { UI_TEXT } from '@/constants/uiText'
import { stripHighlight } from '@/lib/highlight'
import { resolveMedia } from '@/lib/media'
import type { HomePage, Reel } from '@/payload-types'

import styles from './styles.module.css'

interface InstagramProps {
  section: HomePage['instagram']
  /** Personal reels, already sorted by views (most viewed first). */
  reels: Reel[]
}

/** My Instagram page: profile card with a headline number, then the viral reels carousel. */
export const Instagram = ({ section, reels }: InstagramProps) => {
  if (!section?.enabled) return null
  const { profile, highlight } = section
  const avatar = resolveMedia(profile?.avatar)
  const bio = profile?.bio?.split('\n').filter(Boolean).join(' · ')
  const external = { target: '_blank', rel: 'noopener noreferrer' } as const

  return (
    <Section id={SECTION_IDS.instagram}>
      <SectionHeading
        description={section.description}
        eyebrow={section.eyebrow}
        title={section.title}
      />

      {profile?.handle ? (
        <div className={`card ${styles.profile}`} data-reveal>
          <a
            aria-label={UI_TEXT.instagramPage}
            className={styles.avatar}
            href={profile.url}
            {...external}
          >
            <span>
              {avatar ? (
                <MediaImage fill media={avatar} sizes="120px" className={styles.avatarImage} />
              ) : null}
            </span>
          </a>
          <div className={styles.details}>
            <b className={styles.handle}>{profile.handle}</b>
            <div className={styles.numbers}>
              {[
                [profile.posts, UI_TEXT.instagramPosts],
                [profile.followers, UI_TEXT.instagramFollowers],
                [profile.following, UI_TEXT.instagramFollowing],
              ]
                .filter(([value]) => value)
                .map(([value, label]) => (
                  <div key={label}>
                    <strong>{value}</strong>
                    {label}
                  </div>
                ))}
            </div>
            {bio ? <p className={styles.bio}>{bio}</p> : null}
          </div>
          <div className={styles.highlight}>
            {typeof highlight?.value === 'number' ? (
              <b>
                <CountUp value={highlight.value} />
                {highlight.unit ? <em>{highlight.unit}</em> : null}
              </b>
            ) : null}
            {highlight?.label ? <span>{highlight.label}</span> : null}
            {section.buttonLabel ? (
              <a className="btn btn--primary" href={profile.url} {...external}>
                <Icon name="instagram" />
                {section.buttonLabel}
              </a>
            ) : null}
          </div>
        </div>
      ) : null}

      {reels.length ? (
        <Rail
          footer={
            section.hint ? (
              <p className={styles.hint}>
                <Icon name="info" />
                <span>{section.hint}</span>
              </p>
            ) : null
          }
          label={stripHighlight(section.title)}
        >
          {reels.map((reel, index) => (
            <ReelCard
              badge={index === 0 ? UI_TEXT.mostViewed : undefined}
              key={reel.id}
              reel={reel}
              sizes="248px"
            />
          ))}
        </Rail>
      ) : null}
    </Section>
  )
}
