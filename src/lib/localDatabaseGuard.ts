interface LocalEnv {
  NODE_ENV?: string
  VERCEL_ENV?: string
  POSTGRES_URL?: string
  POSTGRES_HOST?: string
  PGHOST?: string
  PGHOST_UNPOOLED?: string
}

const hostOf = (url: string): string | null => {
  try {
    return new URL(url).hostname
  } catch {
    return null
  }
}

/**
 * Why local development must not start with this environment, or `null` when it may.
 *
 * Locally (`next dev`, the Payload CLI) the database must be the Neon `dev` branch or a local
 * Postgres, never production. Two signs that it is production:
 * - `VERCEL_ENV=production`: `.env.local` was pulled from the Production environment.
 * - `POSTGRES_URL` is on the same host as the Neon integration's own variables (`POSTGRES_HOST`,
 *   `PGHOST`): the integration's database, not the `dev` branch's.
 *
 * Production builds and servers (`NODE_ENV=production`, on Vercel or `pnpm build` locally) are not
 * checked. See docs/local-development.md.
 */
export const getLocalDatabaseProblem = (env: LocalEnv): string | null => {
  if (env.NODE_ENV === 'production') return null

  if (env.VERCEL_ENV === 'production') {
    return (
      '.env.local was pulled from the Production environment, so local development would use the ' +
      'production database. Run `vercel env pull .env.local` (Development) instead.'
    )
  }

  const host = env.POSTGRES_URL ? hostOf(env.POSTGRES_URL) : null
  const integrationHosts = [env.POSTGRES_HOST, env.PGHOST, env.PGHOST_UNPOOLED].filter(Boolean)
  if (host && integrationHosts.includes(host)) {
    return (
      "POSTGRES_URL is the Neon integration's database, not the `dev` branch. Remove any " +
      'POSTGRES_URL from .env.development.local and run `vercel env pull .env.local`, see ' +
      'docs/local-development.md.'
    )
  }

  return null
}
