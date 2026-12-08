import { getHomeData } from '@/data/getHomeData'

import { renderShareCard } from './render'

// Rendered once and cached; a content change in Payload expires it with the rest of the site.
export const dynamic = 'force-static'

export async function GET() {
  const { settings } = await getHomeData()
  const { fullName, role } = settings.identity ?? {}
  const image = await renderShareCard(fullName ?? '', role ?? '')

  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/png' } })
}
