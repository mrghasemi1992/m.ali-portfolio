import type { CollectionConfig } from 'payload'

import { publicContentAccess } from '@/access'
import { revalidateSiteHooks } from '@/hooks/revalidateSite'

export const Photos: CollectionConfig = {
  slug: 'photos',
  labels: { singular: 'عکس خبری', plural: 'عکس‌های خبری' },
  access: publicContentAccess,
  orderable: true,
  admin: {
    group: 'نمونه‌کارها',
    useAsTitle: 'title',
    defaultColumns: ['title', 'image', 'category', 'outlet', 'year'],
    description: 'عکس‌های بخش فوتوژورنالیسم. هر عکس زیر یک «موضوع عکس» نمایش داده می‌شود.',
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
      label: 'عکس',
      required: true,
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'photo-categories',
      label: 'موضوع',
      required: true,
    },
    {
      type: 'row',
      fields: [
        { name: 'outlet', type: 'text', label: 'منتشرشده در', admin: { width: '50%' } },
        { name: 'year', type: 'text', label: 'سال', admin: { width: '50%' } },
      ],
    },
    {
      name: 'caption',
      type: 'textarea',
      label: 'توضیح (در لایت‌باکس)',
    },
  ],
}
