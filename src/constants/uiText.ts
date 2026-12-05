/**
 * Fixed interface wording (buttons, accessibility labels). Content editors change everything
 * else from Payload; these strings are part of the UI and change together with the code.
 */
export const UI_TEXT = {
  previous: 'قبلی',
  next: 'بعدی',
  close: 'بستن',
  menu: 'فهرست بخش‌ها',
  sectionsNav: 'بخش‌ها',
  contactNav: 'راه‌های ارتباطی',
  homeLink: 'صفحه‌ی اول',
  views: 'بازدید',
  mostViewed: 'پربازدیدترین',
  openOn: (platform: string) => `رفتن به ${platform}`,
  openLink: 'باز کردن لینک',
  play: 'پخش ویدیو',
  enlarge: 'بزرگ کردن',
  instagramPosts: 'پست',
  instagramFollowers: 'دنبال‌کننده',
  instagramFollowing: 'دنبال‌شونده',
  instagramPage: 'پیج اینستاگرام',
  photoFilter: 'فیلتر عکس‌ها بر اساس موضوع',
  graphicClient: 'کارفرما',
  graphicType: 'نوع کار',
  graphicTools: 'ابزار',
  photoOutlet: 'منتشرشده در',
  photoYear: 'سال',
  timelineRange: (from: string, to: string) => `${from} تا ${to}`,
  videoPlayer: 'پخش‌کننده‌ی ویدیو',
} as const
