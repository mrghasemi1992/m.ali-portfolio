/**
 * CLI seed: `pnpm seed`. Same as the "ساخت محتوای نمونه" button on the admin dashboard.
 * WARNING: deletes all existing content first.
 */
import config from '@payload-config'
import { createLocalReq, getPayload } from 'payload'

import { seed } from '@/endpoints/seed'

const payload = await getPayload({ config })
const req = await createLocalReq({}, payload)

await seed({ payload, req })
process.exit(0)
