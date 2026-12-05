import type { GroupField, TextFieldSingleValidation } from 'payload'

import { type ClickActionType, getYouTubeId, isHttpUrl } from '@/lib/mediaAction'

const validateUrl: TextFieldSingleValidation = (value, { siblingData }) => {
  const url = value?.trim()
  if (!url) return 'آدرس را وارد کنید.'

  const type = (siblingData as { type?: ClickActionType }).type
  if (type === 'youtube') {
    return getYouTubeId(url)
      ? true
      : 'این آدرس یوتیوب معتبر نیست (مثال: https://youtu.be/XXXXXXXXXXX).'
  }

  return isHttpUrl(url) ? true : 'آدرس باید با https:// شروع شود.'
}

/**
 * What happens when a visitor clicks an item: open a link in a new tab, or play a video
 * (YouTube or a direct file such as a Vercel Blob URL) inside the site's own player.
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
      'مشخص کنید با کلیک روی این مورد چه اتفاقی بیفتد. «لینک» صفحه‌ی مقصد را در تب جدید باز می‌کند؛ دو گزینه‌ی دیگر ویدیو را داخل پلیر خود سایت پخش می‌کنند.',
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
        { label: 'ویدیوی یوتیوب (پخش در پلیر سایت)', value: 'youtube' },
        { label: 'فایل ویدیو، مثلاً ورسل (پخش در پلیر سایت)', value: 'file' },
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
          'لینک: آدرس کامل پست یا صفحه. یوتیوب: لینک ویدیو یا Shorts. فایل: لینک مستقیم فایل mp4 / webm (مثلاً آدرس Vercel Blob).',
        style: { direction: 'ltr' },
      },
    },
  ],
})
