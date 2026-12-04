/**
 * Anchor ids of the page sections, in page order. Used by the header navigation, by CTA links
 * such as `#contact`, and by the section components themselves. Changing an id breaks links
 * editors may have typed in the admin (e.g. the hero buttons), so keep them stable.
 */
export const SECTION_IDS = {
  top: 'top',
  activities: 'work',
  instagram: 'instagram',
  brandReels: 'clients',
  videos: 'videos',
  graphics: 'graphics',
  photojournalism: 'photo',
  contact: 'contact',
} as const
