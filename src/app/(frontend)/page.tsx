import { SiteFooter } from '@/components/layout/SiteFooter'
import { type NavItem, SiteHeader } from '@/components/layout/SiteHeader'
import { Activities } from '@/components/sections/Activities'
import { BrandReels } from '@/components/sections/BrandReels'
import { Graphics } from '@/components/sections/Graphics'
import { Hero } from '@/components/sections/Hero'
import { Instagram } from '@/components/sections/Instagram'
import { Partners } from '@/components/sections/Partners'
import { Photojournalism } from '@/components/sections/Photojournalism'
import { Videos } from '@/components/sections/Videos'
import { RevealObserver } from '@/components/ui/RevealObserver'
import { SECTION_IDS } from '@/constants/sections'
import { getHomeData } from '@/data/getHomeData'

/**
 * The whole site is this single page. Data comes from Payload (cached, revalidated on every
 * content change); sections render in a fixed order and hide themselves when disabled or empty.
 */
export default async function HomePage() {
  const data = await getHomeData()
  const { settings, home } = data

  // Header links: sections that are enabled, have a nav label and actually render.
  const navCandidates: Array<
    [
      keyof typeof SECTION_IDS,
      { enabled?: boolean | null; navLabel?: string | null } | null | undefined,
      boolean,
    ]
  > = [
    ['activities', home.activities, true],
    ['instagram', home.instagram, true],
    ['brandReels', home.brandReels, data.brandReels.length > 0],
    ['videos', home.videos, data.videos.length > 0],
    ['graphics', home.graphics, data.graphics.length > 0],
    ['photojournalism', home.photojournalism, data.photos.length > 0],
  ]
  const navItems: NavItem[] = navCandidates
    .filter(([, section, hasContent]) => section?.enabled && section.navLabel && hasContent)
    .map(([key, section]) => ({ id: SECTION_IDS[key], label: section!.navLabel! }))

  return (
    <>
      <SiteHeader
        cta={
          home.hero?.primaryCta?.label && home.hero.primaryCta.href
            ? { label: home.hero.primaryCta.label, href: home.hero.primaryCta.href }
            : null
        }
        fullName={settings.identity?.fullName ?? ''}
        items={navItems}
        role={settings.identity?.role ?? ''}
        shortName={settings.identity?.shortName ?? ''}
      />
      <main id={SECTION_IDS.top}>
        <Hero hero={home.hero} />
        <Partners partners={data.partners} section={home.partners} />
        <Activities section={home.activities} />
        <Instagram reels={data.personalReels} section={home.instagram} />
        <BrandReels reels={data.brandReels} section={home.brandReels} />
        <Videos section={home.videos} videos={data.videos} />
        <Graphics graphics={data.graphics} section={home.graphics} />
        <Photojournalism
          categories={data.photoCategories}
          photos={data.photos}
          section={home.photojournalism}
        />
      </main>
      <SiteFooter contact={settings.contact} />
      <RevealObserver />
    </>
  )
}
