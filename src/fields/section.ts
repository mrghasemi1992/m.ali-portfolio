import type { Field } from 'payload'

export const HIGHLIGHT_HINT =
  'بخشی که باید رنگی (تأکیدی) نمایش داده شود را بین دو ستاره بگذارید: *مثل این*'

interface SectionFieldsOptions {
  /** Section shows up in the header navigation, so it gets a "nav label" field. */
  withNav?: boolean
  /** Label of the description field (some sections render it as an intro paragraph). */
  descriptionLabel?: string
}

/**
 * Common fields of a page section: visibility toggle, navigation label and the heading block
 * (eyebrow pill, title and description). Spread into a named tab of the Home Page global.
 */
export const sectionFields = ({
  withNav = true,
  descriptionLabel = 'توضیح زیر عنوان',
}: SectionFieldsOptions = {}): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: 'enabled',
        type: 'checkbox',
        label: 'این بخش نمایش داده شود',
        defaultValue: true,
        admin: { width: '50%' },
      },
      ...(withNav
        ? ([
            {
              name: 'navLabel',
              type: 'text',
              label: 'عنوان در منوی بالا',
              admin: { width: '50%' },
            },
          ] satisfies Field[])
        : []),
    ],
  },
  {
    name: 'eyebrow',
    type: 'text',
    label: 'برچسب بالای عنوان',
  },
  {
    name: 'title',
    type: 'text',
    label: 'عنوان',
    required: true,
    admin: { description: HIGHLIGHT_HINT },
  },
  {
    name: 'description',
    type: 'textarea',
    label: descriptionLabel,
  },
]
