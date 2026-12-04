import type { CollectionConfig } from 'payload'

import path from 'path'
import { fileURLToPath } from 'url'

import { publicContentAccess } from '@/access'
import { revalidateSiteHooks } from '@/hooks/revalidateSite'

import { generateBlurDataUrl } from './hooks/generateBlurDataUrl'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'فایل', plural: 'رسانه‌ها' },
  folders: true,
  access: publicContentAccess,
  admin: {
    group: 'رسانه',
    description:
      'همه‌ی تصاویر سایت اینجا نگه‌داری می‌شوند. روی Vercel در Vercel Blob و در توسعه‌ی محلی در public/media ذخیره می‌شوند.',
  },
  hooks: {
    beforeChange: [generateBlurDataUrl],
    ...revalidateSiteHooks,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'متن جایگزین (alt)',
      admin: {
        description: 'توضیح کوتاه تصویر برای موتورهای جست‌وجو و کاربرانی که تصویر را نمی‌بینند.',
      },
    },
    {
      name: 'blurDataUrl',
      type: 'text',
      admin: { hidden: true, readOnly: true },
    },
  ],
  upload: {
    // Local fallback when Vercel Blob is disabled (no BLOB_READ_WRITE_TOKEN), e.g. in development.
    staticDir: path.resolve(dirname, '../../../public/media'),
    mimeTypes: ['image/*'],
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    imageSizes: [
      { name: 'thumbnail', width: 300 },
      { name: 'og', width: 1200, height: 630, crop: 'center' },
    ],
  },
}
