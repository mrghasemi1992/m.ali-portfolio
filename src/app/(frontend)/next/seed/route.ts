import config from '@payload-config'
import { headers } from 'next/headers'
import { createLocalReq, getPayload } from 'payload'

import { seed } from '@/endpoints/seed'

// Downloading ~70 sample images can take a while on a slow connection.
export const maxDuration = 300

/** Replaces all content with the v5 sample content. Only logged-in admins may call it. */
export async function POST(): Promise<Response> {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })

  if (!user) {
    return new Response('Action forbidden.', { status: 403 })
  }

  try {
    const req = await createLocalReq({ user }, payload)
    await seed({ payload, req })
    return Response.json({ success: true })
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Error seeding data' })
    return new Response('Error seeding data.', { status: 500 })
  }
}
