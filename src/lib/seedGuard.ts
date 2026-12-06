interface SeedEnv {
  BLOB_READ_WRITE_TOKEN?: string
  VERCEL_ENV?: string
}

/**
 * Why the seed must not run here, or `null` when it may.
 *
 * The seed deletes every media document, and with a Blob token that deletes the files too. Local
 * development (the Neon `dev` branch) and previews share production's Blob store, so seeding
 * there would remove the files the live site still shows. Production itself, and a local database
 * without a token (uploads in `public/media`), may seed.
 */
export const getSeedBlockReason = (env: SeedEnv): string | null => {
  if (!env.BLOB_READ_WRITE_TOKEN || env.VERCEL_ENV === 'production') return null

  return (
    'The seed deletes all media, and this environment shares the production Blob store, so it ' +
    'would delete production files. Unset BLOB_READ_WRITE_TOKEN to seed with local uploads.'
  )
}
