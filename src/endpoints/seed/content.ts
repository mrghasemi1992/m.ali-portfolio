/**
 * Sample content of design v5 (`mali-portfolio/v5`): the texts come from the design,
 * images are placeholders from picsum.photos (fetched by `seed` at run time).
 *
 * Everything here is SAMPLE content and is meant to be replaced from the admin panel.
 */
import type { SiteSetting } from '@/payload-types'

import type { GraphicTileLayout } from './graphicTile'

export const INSTAGRAM_URL = 'https://www.instagram.com/alighasemi_iran/'

/** CC0 sample clip used for every "play in the site's player" video until the real files are uploaded. */
export const SAMPLE_VIDEO_URL =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'

/** A picsum.photos placeholder image. `seed` makes the picture deterministic. */
export interface PlaceholderImage {
  seed: string
  width: number
  height: number
  alt: string
}

const picsum = (seed: string, width: number, height: number, alt: string): PlaceholderImage => ({
  seed,
  width,
  height,
  alt,
})

export const siteSettings: Pick<SiteSetting, 'identity' | 'contact' | 'seo'> = {
  identity: {
    fullName: 'محمدعلی قاسمی',
    shortName: 'قاسمی',
    role: 'Visual Content Creator',
  },
  contact: {
    title: 'راه‌های ارتباطی',
    links: [
      { type: 'instagram', label: 'اینستاگرام', url: INSTAGRAM_URL },
      { type: 'instagram', label: 'اینستاگرام شخصی', url: 'https://www.instagram.com/' },
      { type: 'telegram', label: 'تلگرام', url: 'https://t.me/' },
      { type: 'email', label: 'ایمیل', url: 'hello@example.com' },
    ],
  },
  seo: {
    title: 'محمدعلی قاسمی · Visual Content Creator',
    description:
      'تولیدکننده‌ی محتوا، تدوینگر و مدیر شبکه‌های اجتماعی؛ هفت سال عکاس خبری. نمونه‌کار ریلز، تیزر، گرافیک و عکاسی خبری.',
  },
} as const

export const hero = {
  title: 'محمدعلی قاسمی',
  subtitle: 'Visual Content Creator',
  lead: 'از سال ۱۳۹۷ شروع به کار کردم و با رسانه‌های مطرح کشور، استودیو‌ها، شرکت‌ها و مجموعه‌های برندینگ و تولید محتوا همکاری دارم.',
  primaryCta: { label: 'تماس با من', href: '#contact' },
  secondaryCta: { label: 'دیدن نمونه‌کارها', href: '#instagram' },
  portraitAlt: 'پرتره‌ی محمدعلی قاسمی',
}

export const partnersSection = { enabled: true, title: 'همکاری‌ها و *بازنشر آثار*' }

export const partners = [
  'Reuters',
  'BBC',
  'The Independent',
  'ایسنا',
  'SNN',
  'کرمان‌موکت',
  'آسیاچمن',
  'رسانه تصویری آوش',
]

export const activitiesSection = {
  enabled: true,
  navLabel: 'فعالیت‌ها',
  eyebrow: 'مرور فعالیت‌ها',
  title: 'از ایده تا عدد، *همه‌اش با من*',
  description:
    'کار من از یک سؤال ساده شروع می‌شود: مخاطب این پیج کیست و چرا باید بایستد و نگاه کند؟ بعد از آن، همه‌ی مراحل را خودم جلو می‌برم، از برنامه‌ی محتوا تا گزارش هفتگی.',
}

export const activities = [
  {
    title: 'استراتژی و تقویم محتوا',
    description:
      'شناخت مخاطب، ستون‌های محتوا، برنامه‌ی ماهانه‌ی انتشار و هدف‌هایی که می‌شود اندازه گرفت.',
    image: picsum('plan-desk3', 800, 680, 'میز برنامه‌ریزی محتوا'),
  },
  {
    title: 'تولید و فیلم‌برداری',
    description: 'ریلز، تیزر کوتاه و بلند، پوشش رویداد و نمایشگاه با نگاه یک عکاس خبری.',
    image: picsum('bts-camera2', 800, 680, 'پشت صحنه‌ی فیلم‌برداری'),
  },
  {
    title: 'تدوین و موشن',
    description: 'تدوین ریتم‌دار در Premiere و CapCut، زیرنویس، اصلاح رنگ و قلاب سه ثانیه‌ی اول.',
    image: picsum('edit-suite7', 800, 680, 'میز تدوین'),
  },
  {
    title: 'مدیریت پیج و رشد',
    description: 'انتشار، پاسخ به مخاطب، تحلیل آمار هفتگی و بهینه‌سازی بر اساس داده.',
    image: picsum('crowd-phone5', 800, 680, 'مخاطبان با گوشی'),
  },
  {
    title: 'طراحی و هویت بصری',
    description:
      'کاور، قالب پست، پوستر، لیبل و بسته‌بندی در Photoshop؛ یک زبان بصری ثابت برای کل پیج.',
    image: picsum('package-camp7', 800, 680, 'طراحی بسته‌بندی'),
  },
  {
    title: 'عکاسی',
    description: 'عکاسی خبری، رویداد، محصول و پرتره؛ پشتوانه‌ی هفت سال کار در خبرگزاری.',
    image: picsum('bazaar-photo9', 800, 680, 'عکاسی در بازار'),
  },
]

export const timeline = {
  title: 'سوابق کاری',
  subtitle: 'از خبرگزاری تا مدیریت پیج',
  items: [
    { from: '۱۴۰۱', to: 'اکنون', role: 'تدوینگر و مدیر سوشال مدیا', organization: 'فریلنس' },
    { from: '۱۴۰۳', to: '۱۴۰۵', role: 'تدوینگر و فیلم‌بردار', organization: 'رسانه تصویری آوش' },
    { from: '۱۴۰۲', to: '۱۴۰۴', role: 'گرافیست و عکاس', organization: 'کرمان‌موکت · آسیاچمن' },
    { from: '۱۳۹۸', to: '۱۴۰۱', role: 'عکاس خبری', organization: 'خبرگزاری ایسنا' },
    { from: '۱۳۹۵', to: '۱۳۹۷', role: 'عکاس خبری', organization: 'خبرگزاری SNN' },
  ],
}

export const instagramSection = {
  enabled: true,
  navLabel: 'اینستاگرام',
  eyebrow: 'پیج کاری من',
  title: 'ریلزهایی که *وایرال شدند*',
  description: '',
  profile: {
    handle: 'alighasemi_iran',
    url: INSTAGRAM_URL,
    bio: 'تولید محتوا · ریلز · تدوین\nعکاس خبری سابق ایسنا\nتهران',
    posts: '۱۸۶',
    followers: '۴۸ هزار',
    following: '۳۱۲',
    avatar: picsum('me-portrait4', 400, 400, 'تصویر پروفایل اینستاگرام'),
  },
  highlight: { value: 10, unit: 'M', label: 'بازدید در کمتر از یک ماه' },
  buttonLabel: 'دیدن پیج',
  hint: 'عدد بالای هر ریلز بازدید آن است. با کلیک، خود پست در اینستاگرام باز می‌شود.',
}

export const personalReels = [
  { title: 'یک روز در بازار تهران', views: 4200000, seed: 'bazaar-reel1', duration: '۰:۴۵' },
  { title: 'کویر در یک دقیقه', views: 2600000, seed: 'desert-reel3', duration: '۰:۵۸' },
  { title: 'شب‌های پایتخت', views: 1700000, seed: 'night-city5', duration: '۰:۲۲' },
  { title: 'دربی در ۱۵ ثانیه', views: 1300000, seed: 'derby-reel12', duration: '۰:۱۵' },
  { title: 'آشپزخانه‌ی مادربزرگ', views: 980000, seed: 'kitchen-reel11', duration: '۰:۵۲' },
  { title: 'تهران از بالا', views: 760000, seed: 'roof-reel14', duration: '۰:۳۱' },
]

export const brandReelsSection = {
  enabled: true,
  navLabel: 'ریلز برندها',
  eyebrow: 'برای مجموعه‌ها',
  title: 'ریلزهایی که برای *برندها* ساختم',
  description: 'هر کارت به پست اصلی در پیج همان مجموعه لینک شده است.',
}

export const brandReels = [
  {
    title: 'تیزر غرفه، نمایشگاه بین‌المللی',
    brand: 'کرمان‌موکت',
    views: 320000,
    seed: 'expo-teaser4',
  },
  { title: 'پشت پیشخوان قهوه', brand: 'کافه‌ی محلی', views: 850000, seed: 'coffee-bar9' },
  { title: 'لوک‌بوک لباس محلی', brand: 'برند پوشاک', views: 620000, seed: 'fashion-reel8' },
  { title: 'کات عمودی پادکست', brand: 'رسانه تصویری آوش', views: 210000, seed: 'studio-pod6' },
  { title: 'رونمایی طرح جدید فرش', brand: 'آسیاچمن', views: 180000, seed: 'carpet-new15' },
  { title: 'یک بشقاب، سه روش', brand: 'رستوران', views: 440000, seed: 'plate-food16' },
  { title: 'بسته‌بندی در ۲۰ ثانیه', brand: 'کرمان‌موکت', views: 270000, seed: 'package-reel17' },
  { title: 'یک روز با تیم تولید', brand: 'رسانه تصویری آوش', views: 150000, seed: 'team-day18' },
]

export const videosSection = {
  enabled: true,
  navLabel: 'ویدیوها',
  eyebrow: 'ویدیوی افقی',
  title: 'تیزرها و *ویدیوهای افقی*',
  description: 'روی هر ویدیو بزنید تا در همین صفحه پخش شود.',
}

export const videos: Array<{
  title: string
  client: string
  duration: string
  seed: string
  action: { type: 'link' | 'youtube' | 'file'; url: string }
}> = [
  {
    title: 'تیزر نمایشگاه آسیاچمن',
    client: 'کرمان‌موکت',
    duration: '۱:۲۴',
    seed: 'expo-teaser4',
    action: { type: 'file', url: SAMPLE_VIDEO_URL },
  },
  {
    title: 'پادکست تصویری، فصل اول',
    client: 'رسانه تصویری آوش',
    duration: '۱۲:۰۸',
    seed: 'studio-pod6',
    action: { type: 'file', url: SAMPLE_VIDEO_URL },
  },
  {
    title: 'معرفی خط تولید',
    client: 'کرمان‌موکت',
    duration: '۲:۴۰',
    seed: 'factory-line26',
    action: { type: 'file', url: SAMPLE_VIDEO_URL },
  },
  {
    title: 'گزارش تصویری کویر مرنجاب',
    client: 'پیج شخصی',
    duration: '۴:۱۵',
    seed: 'desert-reel3',
    action: { type: 'file', url: SAMPLE_VIDEO_URL },
  },
  {
    title: 'تیزر افتتاحیه‌ی شعبه',
    client: 'کافه‌ی محلی',
    duration: '۰:۵۵',
    seed: 'cafe-open27',
    action: { type: 'link', url: INSTAGRAM_URL },
  },
]

export const graphicsSection = {
  enabled: true,
  navLabel: 'گرافیک',
  eyebrow: 'طراحی گرافیک',
  title: 'کارهای *گرافیکی*',
  description: 'پوستر، لیبل، بسته‌بندی، کاور و قالب پست. روی هر کار بزنید تا بزرگ شود.',
}

const GRAPHIC_SAMPLE_NOTE = 'نمونه‌ی طرح؛ فایل اصلی بعداً جایگزین می‌شود.'

export const graphics: Array<{
  title: string
  client: string
  type: 'poster' | 'label' | 'cover' | 'packaging' | 'post-template'
  description: string
  tile: {
    layout: GraphicTileLayout
    ratio: [number, number]
    bg: string
    fg: string
    big: string
    small: string
    seed: string
  }
}> = [
  {
    title: 'پوستر نمایشگاه',
    client: 'آسیاچمن',
    type: 'poster',
    description: GRAPHIC_SAMPLE_NOTE,
    tile: {
      layout: 'poster',
      ratio: [4, 5],
      bg: '#1f3b8f',
      fg: '#ffffff',
      big: 'نمایشگاه',
      small: 'بین‌المللی فرش · تهران ۱۴۰۲',
      seed: 'carpet-new15',
    },
  },
  {
    title: 'لیبل محصول',
    client: 'کرمان‌موکت',
    type: 'label',
    description: GRAPHIC_SAMPLE_NOTE,
    tile: {
      layout: 'label',
      ratio: [1, 1],
      bg: '#f4ead8',
      fg: '#7a4b12',
      big: 'دست‌باف',
      small: 'کرمان · ۱۰۰٪ پشم',
      seed: 'wool-close19',
    },
  },
  {
    title: 'کاور ریلز',
    client: 'پیج شخصی',
    type: 'cover',
    description: GRAPHIC_SAMPLE_NOTE,
    tile: {
      layout: 'cover',
      ratio: [9, 16],
      bg: '#111111',
      fg: '#ffd84a',
      big: 'بازار',
      small: 'یک روز در تهران',
      seed: 'bazaar-reel1',
    },
  },
  {
    title: 'جعبه‌ی بسته‌بندی',
    client: 'کرمان‌موکت',
    type: 'packaging',
    description: GRAPHIC_SAMPLE_NOTE,
    tile: {
      layout: 'pack',
      ratio: [3, 2],
      bg: '#e7eef7',
      fg: '#172733',
      big: 'کرمان‌موکت',
      small: 'طرح بسته‌بندی ۱۴۰۳',
      seed: 'package-camp7',
    },
  },
  {
    title: 'قالب پست کمپین',
    client: 'کرمان‌موکت',
    type: 'post-template',
    description: GRAPHIC_SAMPLE_NOTE,
    tile: {
      layout: 'poster',
      ratio: [4, 5],
      bg: '#c94c2c',
      fg: '#ffffff',
      big: '۲۴ پست',
      small: 'یک زبان بصری',
      seed: 'texture-red20',
    },
  },
  {
    title: 'کاور پادکست',
    client: 'رسانه تصویری آوش',
    type: 'cover',
    description: GRAPHIC_SAMPLE_NOTE,
    tile: {
      layout: 'square',
      ratio: [1, 1],
      bg: '#0f1a2b',
      fg: '#f5b301',
      big: 'آوش',
      small: 'فصل اول · ۱۲ قسمت',
      seed: 'studio-pod6',
    },
  },
  {
    title: 'پوستر رویداد',
    client: 'نمونه',
    type: 'poster',
    description: GRAPHIC_SAMPLE_NOTE,
    tile: {
      layout: 'poster',
      ratio: [4, 5],
      bg: '#efe7da',
      fg: '#1d1d1f',
      big: 'شب عکس',
      small: 'نمایش آثار عکاسان خبری',
      seed: 'gallery-night21',
    },
  },
  {
    title: 'هایلایت استوری',
    client: 'کافه‌ی محلی',
    type: 'post-template',
    description: GRAPHIC_SAMPLE_NOTE,
    tile: {
      layout: 'post',
      ratio: [3, 2],
      bg: '#2f6b4f',
      fg: '#ffffff',
      big: 'منو',
      small: 'کاورهای هایلایت',
      seed: 'coffee-bar9',
    },
  },
]

export const photojournalismSection = {
  enabled: true,
  navLabel: 'عکاسی خبری',
  eyebrow: 'فوتوژورنالیسم',
  title: 'هفت سال *عکاس خبری*',
  description:
    'بیش از ۳۵۰ رویداد برای ایسنا و SNN؛ تصاویری که در Reuters، BBC و Independent بازنشر شدند.',
  lightboxLabel: 'عکاسی خبری',
}

/** Filter chips, in display order. */
export const photoCategories = ['خبری', 'اجتماعی', 'ورزشی', 'شهری', 'طبیعت', 'فرهنگی']

const SAMPLE_PHOTO_CAPTION = 'عکس نمونه؛ فایل اصلی بعداً جایگزین می‌شود.'

export const photos: Array<{
  title: string
  category: string
  caption: string
  outlet: string
  year: string
  ratio: [number, number]
  seed: string
}> = [
  {
    title: 'صبح بازار بزرگ',
    category: 'خبری',
    caption: 'بازنشرشده توسط Reuters.',
    outlet: 'ایسنا · Reuters',
    year: '۱۳۹۹',
    ratio: [3, 2],
    seed: 'bazaar-photo9',
  },
  {
    title: 'کودکی در کوچه',
    category: 'اجتماعی',
    caption: 'تقدیرنامه‌ی بخش کودک.',
    outlet: 'Kyrgyzstan Philharmonia',
    year: '۲۰۱۸',
    ratio: [4, 5],
    seed: 'child-alley10',
  },
  {
    title: 'روز انتخابات',
    category: 'خبری',
    caption: 'پوشش میدانی برای خبرگزاری.',
    outlet: 'ایسنا',
    year: '۱۴۰۰',
    ratio: [3, 2],
    seed: 'vote-line22',
  },
  {
    title: 'تمرین تیم ملی',
    category: 'ورزشی',
    caption: 'از مجموعه‌ی عکس‌های ورزشی.',
    outlet: 'SNN',
    year: '۱۳۹۷',
    ratio: [3, 2],
    seed: 'stadium-run23',
  },
  {
    title: 'نگاه',
    category: 'شهری',
    caption: 'تقدیرنامه، بخش آزاد رنگی.',
    outlet: 'Khayyam International',
    year: '۲۰۱۷',
    ratio: [4, 5],
    seed: 'eyes-face24',
  },
  {
    title: 'بعد از باران',
    category: 'طبیعت',
    caption: 'تصویر سال کشور، تقدیرنامه.',
    outlet: 'تصویر سال',
    year: '۱۳۹۹',
    ratio: [3, 2],
    seed: 'rain-street25',
  },
  ...(
    [
      ['خبری', 'press-room31'],
      ['اجتماعی', 'people-walk32'],
      ['اجتماعی', 'old-market33'],
      ['ورزشی', 'track-field34'],
      ['ورزشی', 'team-court35'],
      ['شهری', 'city-night36'],
      ['شهری', 'metro-line37'],
      ['طبیعت', 'desert-dune38'],
      ['طبیعت', 'forest-fog39'],
      ['فرهنگی', 'stage-light40'],
      ['فرهنگی', 'museum-hall41'],
      ['فرهنگی', 'music-night42'],
    ] as const
  ).map(([category, seed]) => ({
    title: 'عکس نمونه',
    category,
    caption: SAMPLE_PHOTO_CAPTION,
    outlet: 'نمونه',
    year: '',
    ratio: [3, 2] as [number, number],
    seed,
  })),
]
