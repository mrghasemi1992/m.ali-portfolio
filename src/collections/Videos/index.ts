import type { CollectionConfig } from 'payload'

import { publicContentAccess } from '@/access'
import { clickActionField } from '@/fields/clickAction'
import { revalidateSiteHooks } from '@/hooks/revalidateSite'

export const Videos: CollectionConfig = {
  slug: 'videos',
  labels: { singular: 'ویدیوی افقی', plural: 'تیزرها و ویدیوها' },
  access: publicContentAccess,
  orderable: true,
  admin: {
    group: 'نمونه‌کارها',
    useAsTitle: 'title',
    defaultColumns: ['title', 'cover', 'client', 'action.type'],
    description: 'تیزرها و ویدیوهای افقی. اولین مورد این فهرست در سایت بزرگ‌تر نمایش داده می‌شود.',
  },
  hooks: revalidateSiteHooks,
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'عنوان',
      required: true,
    },
    {
      type: 'row',
      fields: [
        { name: 'client', type: 'text', label: 'کارفرما / مجموعه', admin: { width: '50%' } },
        {
          name: 'duration',
          type: 'text',
          label: 'مدت',
          admin: { width: '50%', placeholder: '۱:۲۴' },
        },
      ],
    },
    {
      name: 'cover',
      type: 'upload',
      relationTo: 'media',
      label: 'تصویر پیش‌نمایش (کاور)',
      required: true,
      admin: { description: 'نسبت افقی ۱۶:۹.' },
    },
    clickActionField({ defaultType: 'video' }),
  ],
}
