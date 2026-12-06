import { describe, expect, it } from 'vitest'

import { getLocalDatabaseProblem } from '@/lib/localDatabaseGuard'

const PROD_HOST = 'ep-prod-pooler.eu-central-1.aws.neon.tech'
const DEV_HOST = 'ep-dev-pooler.eu-central-1.aws.neon.tech'
const url = (host: string) => `postgresql://user:secret@${host}/neondb?sslmode=require`

/** What `vercel env pull` writes while Development is on the Neon integration. */
const pulled = { POSTGRES_URL: url(PROD_HOST), POSTGRES_HOST: PROD_HOST, PGHOST: PROD_HOST }

describe('getLocalDatabaseProblem', () => {
  it('allows the dev branch overriding the pulled URL', () => {
    expect(getLocalDatabaseProblem({ ...pulled, POSTGRES_URL: url(DEV_HOST) })).toBeNull()
  })

  it('allows a local Postgres', () => {
    expect(
      getLocalDatabaseProblem({ POSTGRES_URL: 'postgresql://postgres@127.0.0.1:54320/mali' }),
    ).toBeNull()
  })

  it('blocks the integration database without a dev override', () => {
    expect(getLocalDatabaseProblem(pulled)).toMatch(/Neon integration's database/)
  })

  it('blocks an .env.local pulled from Production', () => {
    expect(
      getLocalDatabaseProblem({ POSTGRES_URL: url(DEV_HOST), VERCEL_ENV: 'production' }),
    ).toMatch(/pulled from the Production environment/)
  })

  it('never checks production builds and servers', () => {
    expect(
      getLocalDatabaseProblem({ ...pulled, NODE_ENV: 'production', VERCEL_ENV: 'production' }),
    ).toBeNull()
  })

  it('ignores a URL it cannot parse', () => {
    expect(getLocalDatabaseProblem({ POSTGRES_URL: 'not a url', PGHOST: PROD_HOST })).toBeNull()
  })
})
