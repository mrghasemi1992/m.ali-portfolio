import { vercelPostgresAdapter } from '@payloadcms/db-vercel-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { fa } from '@payloadcms/translations/languages/fa'
import path from 'path'
import { buildConfig, type PayloadRequest } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Graphics } from './collections/Graphics'
import { Media } from './collections/Media'
import { Partners } from './collections/Partners'
import { PhotoCategories } from './collections/PhotoCategories'
import { Photos } from './collections/Photos'
import { Reels } from './collections/Reels'
import { Users } from './collections/Users'
import { Videos } from './collections/Videos'
import { HomePage } from './globals/HomePage'
import { SiteSettings } from './globals/SiteSettings'
import { getLocalDatabaseProblem } from './lib/localDatabaseGuard'
import { getServerSideURL } from './lib/url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

// Local development and the Payload CLI must never run on the production database.
const localDatabaseProblem = getLocalDatabaseProblem(process.env)
if (localDatabaseProblem) throw new Error(localDatabaseProblem)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' · پنل مدیریت',
      icons: [
        { rel: 'icon', url: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', url: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', url: '/apple-touch-icon.png' },
      ],
    },
    components: {
      beforeDashboard: ['@/components/admin/BeforeDashboard'],
    },
  },
  // Persian is the only admin language, so the panel is Persian and right-to-left whatever the
  // browser's language is.
  i18n: {
    fallbackLanguage: 'fa',
    supportedLanguages: { fa },
  },
  // Collections, in the order they appear in the admin sidebar groups.
  collections: [Partners, Reels, Videos, Graphics, Photos, PhotoCategories, Media, Users],
  globals: [HomePage, SiteSettings],
  editor: lexicalEditor(),
  db: vercelPostgresAdapter({
    // Connection strings pointing at localhost automatically use a plain `pg` pool.
    pool: { connectionString: process.env.POSTGRES_URL || '' },
    // The schema changes only through migrations, never by `next dev` pushing it, so a database
    // reached by mistake (production) is never altered and the dev branch follows production.
    push: false,
  }),
  cors: [getServerSideURL()].filter(Boolean),
  plugins: [
    vercelBlobStorage({
      // Without a token (local development) the plugin is disabled and uploads go to `public/media`.
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
      // Keep the plugin's fields in the schema even when disabled, so local migrations match production.
      alwaysInsertFields: true,
      // Files go straight from the browser to Blob, so the 4.5 MB serverless body limit doesn't apply.
      clientUploads: true,
      collections: {
        // Media URLs point directly at the public Blob CDN instead of being proxied through Payload.
        media: { disablePayloadAccessControl: true },
      },
    }),
  ],
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        if (req.user) return true
        // Vercel Cron authenticates with `Authorization: Bearer <CRON_SECRET>`.
        const secret = process.env.CRON_SECRET
        return Boolean(secret) && req.headers.get('authorization') === `Bearer ${secret}`
      },
    },
    tasks: [],
  },
})
