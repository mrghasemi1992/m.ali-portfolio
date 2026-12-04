import type { CollectionConfig } from 'payload'

import { publicContentAccess } from '@/access'
import { revalidateSiteHooks } from '@/hooks/revalidateSite'

import { GRAPHIC_TYPES } from './types'

export const Graphics: CollectionConfig = {
  slug: 'graphics',
  labels: { singular: 'کار گرافیکی', plural: 'کارهای گرافیکی' },
  access: publicContentAccess,
  orderable: true,
  admin: {
    group: 'نمونه‌کارها',
    useAsTitle: 'title',
    defaultColumns: ['title', 'image', 'type', 'client'],
    description: 'با کلیک روی هر کار، تصویر در ابعاد بزرگ (لایت‌باکس) باز می‌شود.',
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
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'تصویر',
      required: true,
      admin: { description: 'هر نسبتی قابل قبول است؛ چیدمان سایت با نسبت تصویر تنظیم می‌شود.' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'نوع کار',
          required: true,
          defaultValue: 'poster',
          options: [...GRAPHIC_TYPES],
          admin: { width: '33%' },
        },
        { name: 'client', type: 'text', label: 'کارفرما', admin: { width: '33%' } },
        {
          name: 'tools',
          type: 'text',
          label: 'ابزار',
          defaultValue: 'Photoshop',
          admin: { width: '33%' },
        },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'توضیح (در لایت‌باکس)',
    },
  ],
}
