import type { CollectionConfig } from 'payload'

import { publicContentAccess } from '@/access'
import { clickActionField } from '@/fields/clickAction'
import { revalidateSiteHooks } from '@/hooks/revalidateSite'

export const REEL_PLACEMENTS = {
  personal: 'personal',
  brand: 'brand',
} as const

export const Reels: CollectionConfig = {
  slug: 'reels',
  labels: { singular: 'ریلز', plural: 'ریلزها' },
  access: publicContentAccess,
  orderable: true,
  admin: {
    group: 'نمونه‌کارها',
    useAsTitle: 'title',
    defaultColumns: ['title', 'cover', 'placement', 'views', 'action.type'],
    description:
      'ریلزهای عمودی. «پیج من» در بخش اینستاگرام (به ترتیب بازدید) و «برای برندها» در بخش ریلز برندها (به ترتیب همین فهرست) نمایش داده می‌شوند.',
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
        {
          name: 'placement',
          type: 'select',
          label: 'بخش نمایش',
          required: true,
          defaultValue: REEL_PLACEMENTS.personal,
          options: [
            { label: 'پیج من (وایرال)', value: REEL_PLACEMENTS.personal },
            { label: 'برای برندها', value: REEL_PLACEMENTS.brand },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'brand',
          type: 'text',
          label: 'نام برند',
          admin: {
            width: '50%',
            condition: (_, siblingData) => siblingData?.placement === REEL_PLACEMENTS.brand,
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'views',
          type: 'number',
          label: 'تعداد بازدید',
          required: true,
          min: 0,
          admin: {
            width: '50%',
            description: 'عدد کامل، مثلاً 4200000. در سایت به‌صورت ۴٫۲M نمایش داده می‌شود.',
          },
        },
        {
          name: 'duration',
          type: 'text',
          label: 'مدت (اختیاری)',
          admin: { width: '50%', placeholder: '۰:۴۵' },
        },
      ],
    },
    {
      name: 'cover',
      type: 'upload',
      relationTo: 'media',
      label: 'تصویر پیش‌نمایش (کاور)',
      required: true,
      admin: { description: 'نسبت عمودی ۹:۱۶.' },
    },
    clickActionField({ defaultType: 'link' }),
  ],
}
