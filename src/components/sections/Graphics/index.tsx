import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SECTION_IDS } from '@/constants/sections'
import type { Graphic, HomePage } from '@/payload-types'

import { GraphicsGallery } from './GraphicsGallery'

interface GraphicsProps {
  section: HomePage['graphics']
  graphics: Graphic[]
}

/** Graphic design work in a masonry grid; each piece opens in the lightbox. */
export const Graphics = ({ section, graphics }: GraphicsProps) => {
  if (!section?.enabled || !graphics.length) return null

  return (
    <Section id={SECTION_IDS.graphics}>
      <SectionHeading
        description={section.description}
        eyebrow={section.eyebrow}
        title={section.title}
      />
      <GraphicsGallery graphics={graphics} />
    </Section>
  )
}
