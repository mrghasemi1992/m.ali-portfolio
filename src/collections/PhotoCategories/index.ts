import type { CollectionConfig } from 'payload'

import { publicContentAccess } from '@/access'
import { revalidateSiteHooks } from '@/hooks/revalidateSite'

export const PhotoCategories: CollectionConfig = {
  slug: 'photo-categories',
  labels: { singular: 'موضوع عکس', plural: 'موضوع‌های عکس' },
  access: publicContentAccess,
  orderable: true,
  admin: {
    group: 'نمونه‌کارها',
    useAsTitle: 'title',
    description: 'دکمه‌های فیلتر بخش عکاسی خبری. ترتیب این فهرست ترتیب دکمه‌ها در سایت است.',
  },
  hooks: revalidateSiteHooks,
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'عنوان',
      required: true,
      unique: true,
    },
  ],
}
