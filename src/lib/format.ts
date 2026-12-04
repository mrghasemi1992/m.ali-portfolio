const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹'

/** Replaces latin digits with Persian ones: `"12"` → `"۱۲"`. */
export const toPersianDigits = (value: string | number): string =>
  String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit)

/** Compact view count in Persian digits: `4200000` → `"۴٫۲M"`, `980000` → `"۹۸۰K"`. */
export const formatViews = (views: number): string => {
  const [value, unit] =
    views >= 1e6 ? [views / 1e6, 'M'] : views >= 1e3 ? [views / 1e3, 'K'] : [views, '']
  const rounded = (Math.round(value * 10) / 10).toString().replace('.', '٫')
  return toPersianDigits(rounded) + unit
}
