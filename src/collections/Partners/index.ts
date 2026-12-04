import type { CollectionConfig } from 'payload'

import { publicContentAccess } from '@/access'
import { revalidateSiteHooks } from '@/hooks/revalidateSite'

export const Partners: CollectionConfig = {
  slug: 'partners',
  labels: { singular: 'همکاری / رسانه', plural: 'همکاری‌ها و بازنشر' },
  access: publicContentAccess,
  orderable: true,
  admin: {
    group: 'نمونه‌کارها',
    useAsTitle: 'name',
    defaultColumns: ['name', 'logo', 'url'],
    description: 'لوگوهای نوار متحرک «همکاری‌ها و بازنشر آثار» زیر هیرو.',
  },
  hooks: revalidateSiteHooks,
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'نام',
      required: true,
      admin: { description: 'اگر لوگو آپلود نشود، همین نام به‌صورت متن نمایش داده می‌شود.' },
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'لوگو',
      admin: { description: 'ترجیحاً PNG یا SVG با پس‌زمینه‌ی شفاف.' },
    },
    {
      name: 'monochrome',
      type: 'checkbox',
      label: 'لوگو تک‌رنگ (سفید) نمایش داده شود',
      defaultValue: true,
      admin: {
        condition: (_, siblingData) => Boolean(siblingData?.logo),
        description: 'برای اینکه همه‌ی لوگوها روی پس‌زمینه‌ی تیره یکدست دیده شوند.',
      },
    },
    {
      name: 'url',
      type: 'text',
      label: 'لینک (اختیاری)',
      admin: { style: { direction: 'ltr' } },
    },
  ],
}
