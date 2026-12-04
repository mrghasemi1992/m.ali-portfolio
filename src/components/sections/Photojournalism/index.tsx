import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SECTION_IDS } from '@/constants/sections'
import type { HomePage, Photo, PhotoCategory } from '@/payload-types'

import { PhotoGallery } from './PhotoGallery'
import styles from './styles.module.css'

interface PhotojournalismProps {
  section: HomePage['photojournalism']
  photos: Photo[]
  categories: PhotoCategory[]
}

/** Photojournalism panel: category filter chips and a photo grid that opens in the lightbox. */
export const Photojournalism = ({ section, photos, categories }: PhotojournalismProps) => {
  if (!section?.enabled || !photos.length) return null

  return (
    <Section id={SECTION_IDS.photojournalism}>
      <div className={styles.panel}>
        <SectionHeading
          description={section.description}
          eyebrow={section.eyebrow}
          title={section.title}
          tone="onPanel"
        />
        <PhotoGallery
          categories={categories}
          kindLabel={section.lightboxLabel ?? ''}
          photos={photos}
        />
      </div>
    </Section>
  )
}
