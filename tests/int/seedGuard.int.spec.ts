import { describe, expect, it } from 'vitest'

import { getSeedBlockReason } from '@/lib/seedGuard'

const TOKEN = 'vercel_blob_rw_store_secret'

describe('getSeedBlockReason', () => {
  it('allows seeding without a Blob token (uploads in public/media)', () => {
    expect(getSeedBlockReason({})).toBeNull()
    expect(getSeedBlockReason({ VERCEL_ENV: 'development' })).toBeNull()
  })

  it('allows seeding in production', () => {
    expect(
      getSeedBlockReason({ BLOB_READ_WRITE_TOKEN: TOKEN, VERCEL_ENV: 'production' }),
    ).toBeNull()
  })

  it.each([['development'], ['preview'], [undefined]])(
    'blocks seeding with the shared Blob token when VERCEL_ENV is %s',
    (vercelEnv) => {
      expect(getSeedBlockReason({ BLOB_READ_WRITE_TOKEN: TOKEN, VERCEL_ENV: vercelEnv })).toMatch(
        /production Blob store/,
      )
    },
  )
})
