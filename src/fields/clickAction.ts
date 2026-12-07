import type { GroupField, TextFieldSingleValidation } from 'payload'

import { type ClickActionType, getVideoSource, isHttpUrl } from '@/lib/mediaAction'

const validateUrl: TextFieldSingleValidation = (value, { siblingData }) => {
  const url = value?.trim()
  if (!url) return 'آدرس را وارد کنید.'

  const type = (siblingData as { type?: ClickActionType }).type
  if (type === 'video') {
    return getVideoSource(url)
      ? true
      : 'لینک یک ویدیوی یوتیوب یا لینک مستقیم فایل ویدیو (mp4، webm، mov یا m4v) را وارد کنید.'
  }

  return isHttpUrl(url) ? true : 'آدرس باید با https:// شروع شود.'
}

/**
 * What happens when a visitor clicks an item: open a link in a new tab, or play a video
 * inside the site's own player. The player tells YouTube from a direct file (such as a Vercel
 * Blob URL) by the address, so the editor doesn't have to.
 * Resolved for the UI by `resolveMediaAction` in `src/lib/mediaAction.ts`.
 */
export const clickActionField = ({
  defaultType,
}: {
  defaultType: ClickActionType
}): GroupField => ({
  name: 'action',
  type: 'group',
  label: 'رفتار کلیک',
  admin: {
    description:
      'مشخص کنید با کلیک روی این مورد چه اتفاقی بیفتد. «لینک» صفحه‌ی مقصد را در تب جدید باز می‌کند؛ «ویدیو» آن را داخل پلیر خود سایت پخش می‌کند.',
  },
  fields: [
    {
      name: 'type',
      type: 'radio',
      label: 'نوع',
      required: true,
      defaultValue: defaultType,
      options: [
        { label: 'لینک (باز شدن در تب جدید)', value: 'link' },
        { label: 'ویدیو (پخش در پلیر سایت)', value: 'video' },
      ],
      admin: { layout: 'vertical' },
    },
    {
      name: 'url',
      type: 'text',
      label: 'آدرس',
      required: true,
      validate: validateUrl,
      admin: {
        description:
          'لینک: آدرس کامل پست یا صفحه. ویدیو: لینک ویدیو یا Shorts یوتیوب، یا لینک مستقیم فایل mp4 / webm (مثلاً آدرس Vercel Blob).',
        style: { direction: 'ltr' },
      },
    },
  ],
})
