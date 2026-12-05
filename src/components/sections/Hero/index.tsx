import { MediaImage } from '@/components/ui/MediaImage'
import { cssVars } from '@/lib/cssVars'
import { resolveMedia } from '@/lib/media'
import type { HomePage } from '@/payload-types'

import { HeroStage } from './HeroStage'
import styles from './styles.module.css'

export const Hero = ({ hero }: { hero: HomePage['hero'] }) => {
  const portrait = resolveMedia(hero?.portrait)
  const ctas = [
    { ...hero?.primaryCta, variant: 'btn--primary' },
    { ...hero?.secondaryCta, variant: 'btn--glass' },
  ].filter((cta) => cta.label && cta.href)

  return (
    <div className={`wrap ${styles.hero}`}>
      {/* Trims the light fringe around the cut-out portrait so it sits cleanly on the dark card. */}
      <svg aria-hidden="true" className={styles.filters} focusable="false" height="0" width="0">
        <filter colorInterpolationFilters="sRGB" id="portrait-trim">
          <feMorphology in="SourceAlpha" operator="erode" radius="2" result="a" />
          <feComposite in="SourceGraphic" in2="a" operator="in" />
        </filter>
      </svg>

      <div className={styles.card}>
        <div className={styles.text}>
          <h1 className={styles.title}>
            <span className={styles.line}>
              <span style={cssVars({ '--i': 0 })}>{hero?.title}</span>
            </span>
            {hero?.subtitle ? (
              <span className={styles.line}>
                <span style={cssVars({ '--i': 1 })}>
                  <bdi className="acc" dir="auto">
                    {hero.subtitle}
                  </bdi>
                </span>
              </span>
            ) : null}
          </h1>
          {hero?.lead ? (
            <p className={`${styles.lead} ${styles.fade}`} style={cssVars({ '--i': 4 })}>
              {hero.lead}
            </p>
          ) : null}
          {ctas.length ? (
            <div className={`${styles.ctas} ${styles.fade}`} style={cssVars({ '--i': 5 })}>
              {ctas.map((cta) => (
                <a className={`btn ${cta.variant}`} href={cta.href!} key={cta.variant}>
                  {cta.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <HeroStage>
          {portrait ? (
            <MediaImage
              className={styles.portrait}
              media={portrait}
              priority
              sizes="(max-width: 900px) 100vw, 620px"
              style={{ objectFit: 'contain', objectPosition: 'bottom center' }}
            />
          ) : null}
        </HeroStage>
      </div>
    </div>
  )
}
