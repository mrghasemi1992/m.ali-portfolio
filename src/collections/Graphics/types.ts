/**
 * Graphic types, shared by the collection config and the website (client components import
 * this file, so it must not import anything from Payload).
 */
export const GRAPHIC_TYPES = [
  { label: 'پوستر', value: 'poster' },
  { label: 'لیبل', value: 'label' },
  { label: 'کاور', value: 'cover' },
  { label: 'بسته‌بندی', value: 'packaging' },
  { label: 'قالب پست', value: 'post-template' },
  { label: 'هویت بصری', value: 'identity' },
  { label: 'سایر', value: 'other' },
] as const

export type GraphicType = (typeof GRAPHIC_TYPES)[number]['value']

export const getGraphicTypeLabel = (value: string | null | undefined): string =>
  GRAPHIC_TYPES.find((type) => type.value === value)?.label ?? ''
