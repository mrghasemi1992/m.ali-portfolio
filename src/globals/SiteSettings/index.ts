import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { revalidateSiteAfterGlobalChange } from '@/hooks/revalidateSite'

export const CONTACT_LINK_TYPES = [
  { label: 'اینستاگرام', value: 'instagram' },
  { label: 'تلگرام', value: 'telegram' },
  { label: 'واتس‌اپ', value: 'whatsapp' },
  { label: 'ایمیل', value: 'email' },
  { label: 'تلفن', value: 'phone' },
  { label: 'لینکدین', value: 'linkedin' },
  { label: 'یوتیوب', value: 'youtube' },
  { label: 'وب‌سایت', value: 'website' },
] as const

export type ContactLinkType = (typeof CONTACT_LINK_TYPES)[number]['value']

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'تنظیمات سایت',
  access: { read: anyone, update: authenticated },
  admin: {
    group: 'صفحه‌ی اصلی',
    description: 'هویت، راه‌های ارتباطی و تنظیمات سئو.',
  },
  hooks: { afterChange: [revalidateSiteAfterGlobalChange] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'identity',
          label: 'هویت',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'fullName',
                  type: 'text',
                  label: 'نام کامل',
                  required: true,
                  admin: { width: '50%' },
                },
                {
                  name: 'shortName',
                  type: 'text',
                  label: 'نام کوتاه (لوگوی منو)',
                  required: true,
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'role',
              type: 'text',
              label: 'عنوان شغلی',
              required: true,
              admin: {
                description: 'کنار لوگو، در عنوان صفحه و روی کارت اشتراک‌گذاری نمایش داده می‌شود.',
              },
            },
          ],
        },
        {
          name: 'contact',
          label: 'راه‌های ارتباطی',
          fields: [
            { name: 'title', type: 'text', label: 'عنوان فوتر', required: true },
            {
              name: 'links',
              type: 'array',
              label: 'لینک‌ها',
              labels: { singular: 'لینک', plural: 'لینک‌ها' },
              admin: { initCollapsed: true },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'type',
                      type: 'select',
                      label: 'نوع (آیکون)',
                      required: true,
                      options: [...CONTACT_LINK_TYPES],
                      admin: { width: '30%' },
                    },
                    {
                      name: 'label',
                      type: 'text',
                      label: 'متن',
                      required: true,
                      admin: { width: '30%' },
                    },
                    {
                      name: 'url',
                      type: 'text',
                      label: 'آدرس',
                      required: true,
                      admin: {
                        width: '40%',
                        style: { direction: 'ltr' },
                        description: 'ایمیل و تلفن را بدون mailto: یا tel: هم می‌توانید وارد کنید.',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'seo',
          label: 'سئو و اشتراک‌گذاری',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'عنوان صفحه (title)',
              admin: { description: 'خالی بماند: «نام کامل | عنوان شغلی».' },
            },
            { name: 'description', type: 'textarea', label: 'توضیح (meta description)' },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'تصویر اشتراک‌گذاری (Open Graph)',
              admin: {
                description:
                  'خالی بماند: کارتی با نام کامل و عنوان شغلی ساخته می‌شود. ابعاد پیشنهادی ۱۲۰۰×۶۳۰.',
              },
            },
          ],
        },
      ],
    },
  ],
}
