/**
 * Editors mark the highlighted (accent-coloured) part of a heading with asterisks:
 * `"ریلزهایی که برای *برندها* ساختم"`. This splits such a string into parts.
 */
export interface HighlightPart {
  text: string
  highlighted: boolean
}

export const parseHighlight = (input: string | null | undefined): HighlightPart[] => {
  if (!input) return []

  return input
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.length > 2 && part.startsWith('*') && part.endsWith('*')
        ? { text: part.slice(1, -1), highlighted: true }
        : { text: part, highlighted: false },
    )
}

/** Plain text version (asterisks removed), e.g. for `aria-label`s and metadata. */
export const stripHighlight = (input: string | null | undefined): string =>
  parseHighlight(input)
    .map((part) => part.text)
    .join('')
