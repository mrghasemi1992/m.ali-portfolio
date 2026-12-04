import type { Field, GlobalConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { HIGHLIGHT_HINT, sectionFields } from '@/fields/section'
import { revalidateSiteAfterGlobalChange } from '@/hooks/revalidateSite'

const ctaGroup = (name: string, label: string): Field => ({
  name,
  type: 'group',
  label,
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', label: 'متن دکمه', admin: { width: '50%' } },
        {
          name: 'href',
          type: 'text',
          label: 'مقصد',
          admin: {
            width: '50%',
            style: { direction: 'ltr' },
            description: 'لینک کامل یا شناسه‌ی بخش: #contact، #instagram، #work، ...',
          },
        },
      ],
    },
  ],
})

/**
 * Every text, image and list that is part of the single-page layout but is not a growing
 * portfolio collection lives here, one tab per section, in page order.
 */
export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'صفحه‌ی اصلی',
  access: { read: anyone, update: authenticated },
  admin: {
    group: 'صفحه‌ی اصلی',
    description:
      'متن‌ها و تصاویر بخش‌های صفحه، به ترتیب نمایش. فهرست نمونه‌کارها در گروه «نمونه‌کارها» است.',
  },
  hooks: { afterChange: [revalidateSiteAfterGlobalChange] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'hero',
          label: 'هیرو',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  label: 'خط اول عنوان',
                  required: true,
                  admin: { width: '50%' },
                },
                {
                  name: 'subtitle',
                  type: 'text',
                  label: 'خط دوم عنوان (رنگی)',
                  admin: { width: '50%', description: 'متن لاتین هم پشتیبانی می‌شود.' },
                },
              ],
            },
            { name: 'lead', type: 'textarea', label: 'متن معرفی' },
            ctaGroup('primaryCta', 'دکمه‌ی اصلی'),
            ctaGroup('secondaryCta', 'دکمه‌ی دوم'),
            {
              name: 'portrait',
              type: 'upload',
              relationTo: 'media',
              label: 'پرتره (دوربری‌شده)',
              admin: { description: 'PNG با پس‌زمینه‌ی شفاف؛ سر تصویر از کادر بیرون می‌زند.' },
            },
          ],
        },
        {
          name: 'partners',
          label: 'همکاری‌ها',
          description: 'لوگوها از مجموعه‌ی «همکاری‌ها و بازنشر» خوانده می‌شوند.',
          fields: [
            {
              name: 'enabled',
              type: 'checkbox',
              label: 'این بخش نمایش داده شود',
              defaultValue: true,
            },
            {
              name: 'title',
              type: 'text',
              label: 'عنوان',
              required: true,
              admin: { description: HIGHLIGHT_HINT },
            },
          ],
        },
        {
          name: 'activities',
          label: 'فعالیت‌ها',
          fields: [
            ...sectionFields({ descriptionLabel: 'متن معرفی زیر عنوان' }),
            {
              name: 'items',
              type: 'array',
              label: 'کارت‌های فعالیت',
              labels: { singular: 'فعالیت', plural: 'فعالیت‌ها' },
              admin: { initCollapsed: true },
              fields: [
                { name: 'title', type: 'text', label: 'عنوان', required: true },
                { name: 'description', type: 'textarea', label: 'توضیح' },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'تصویر',
                  required: true,
                },
              ],
            },
            {
              name: 'timeline',
              type: 'group',
              label: 'سوابق کاری',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'title', type: 'text', label: 'عنوان', admin: { width: '50%' } },
                    { name: 'subtitle', type: 'text', label: 'زیرعنوان', admin: { width: '50%' } },
                  ],
                },
                {
                  name: 'items',
                  type: 'array',
                  label: 'سوابق',
                  labels: { singular: 'سابقه', plural: 'سوابق' },
                  admin: { initCollapsed: true },
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'from',
                          type: 'text',
                          label: 'از',
                          required: true,
                          admin: { width: '20%' },
                        },
                        {
                          name: 'to',
                          type: 'text',
                          label: 'تا',
                          required: true,
                          admin: { width: '20%' },
                        },
                        {
                          name: 'role',
                          type: 'text',
                          label: 'سمت',
                          required: true,
                          admin: { width: '30%' },
                        },
                        {
                          name: 'organization',
                          type: 'text',
                          label: 'مجموعه',
                          admin: { width: '30%' },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          name: 'instagram',
          label: 'اینستاگرام',
          description: 'ریلزها از مجموعه‌ی «ریلزها» با بخش نمایش «پیج من» خوانده می‌شوند.',
          fields: [
            ...sectionFields(),
            {
              name: 'profile',
              type: 'group',
              label: 'کارت پروفایل',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'handle',
                      type: 'text',
                      label: 'نام کاربری',
                      required: true,
                      admin: { width: '50%', style: { direction: 'ltr' } },
                    },
                    {
                      name: 'url',
                      type: 'text',
                      label: 'لینک پیج',
                      required: true,
                      admin: { width: '50%', style: { direction: 'ltr' } },
                    },
                  ],
                },
                { name: 'avatar', type: 'upload', relationTo: 'media', label: 'تصویر پروفایل' },
                {
                  name: 'bio',
                  type: 'textarea',
                  label: 'بیو',
                  admin: { description: 'هر خط جداگانه با « · » کنار هم نمایش داده می‌شود.' },
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'posts', type: 'text', label: 'تعداد پست', admin: { width: '33%' } },
                    {
                      name: 'followers',
                      type: 'text',
                      label: 'دنبال‌کننده',
                      admin: { width: '33%' },
                    },
                    {
                      name: 'following',
                      type: 'text',
                      label: 'دنبال‌شونده',
                      admin: { width: '33%' },
                    },
                  ],
                },
              ],
            },
            {
              name: 'highlight',
              type: 'group',
              label: 'عدد شاخص',
              admin: {
                description: 'عدد بزرگ کنار کارت پروفایل؛ هنگام نمایش از صفر شمرده می‌شود.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'value', type: 'number', label: 'عدد', admin: { width: '25%' } },
                    {
                      name: 'unit',
                      type: 'text',
                      label: 'واحد',
                      admin: { width: '25%', placeholder: 'M' },
                    },
                    { name: 'label', type: 'text', label: 'توضیح', admin: { width: '50%' } },
                  ],
                },
              ],
            },
            { name: 'buttonLabel', type: 'text', label: 'متن دکمه‌ی پیج' },
            { name: 'hint', type: 'textarea', label: 'راهنمای زیر ریلزها' },
          ],
        },
        {
          name: 'brandReels',
          label: 'ریلز برندها',
          description: 'ریلزها از مجموعه‌ی «ریلزها» با بخش نمایش «برای برندها» خوانده می‌شوند.',
          fields: sectionFields(),
        },
        {
          name: 'videos',
          label: 'ویدیوها',
          description: 'ویدیوها از مجموعه‌ی «تیزرها و ویدیوها» خوانده می‌شوند.',
          fields: sectionFields(),
        },
        {
          name: 'graphics',
          label: 'گرافیک',
          description: 'کارها از مجموعه‌ی «کارهای گرافیکی» خوانده می‌شوند.',
          fields: sectionFields(),
        },
        {
          name: 'photojournalism',
          label: 'عکاسی خبری',
          description:
            'عکس‌ها از مجموعه‌ی «عکس‌های خبری» و فیلترها از «موضوع‌های عکس» خوانده می‌شوند.',
          fields: [
            ...sectionFields(),
            {
              name: 'lightboxLabel',
              type: 'text',
              label: 'برچسب لایت‌باکس',
              defaultValue: 'عکاسی خبری',
            },
          ],
        },
      ],
    },
  ],
}
