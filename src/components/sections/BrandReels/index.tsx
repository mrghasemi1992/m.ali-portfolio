import { ReelCard } from '@/components/ui/ReelCard'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SECTION_IDS } from '@/constants/sections'
import type { HomePage, Reel } from '@/payload-types'

import styles from './styles.module.css'

interface BrandReelsProps {
  section: HomePage['brandReels']
  reels: Reel[]
}

/** Reels made for other brands, in a 4-column grid. */
export const BrandReels = ({ section, reels }: BrandReelsProps) => {
  if (!section?.enabled || !reels.length) return null

  return (
    <Section id={SECTION_IDS.brandReels}>
      <SectionHeading
        description={section.description}
        eyebrow={section.eyebrow}
        title={section.title}
      />
      <div className={styles.grid}>
        {reels.map((reel) => (
          <ReelCard
            key={reel.id}
            layout="grid"
            reel={reel}
            showBrand
            sizes="(max-width: 900px) 50vw, (max-width: 1080px) 33vw, 300px"
          />
        ))}
      </div>
    </Section>
  )
}
