import { Fragment } from 'react'

import { parseHighlight } from '@/lib/highlight'

interface HighlightProps {
  /** Text where the accent part is wrapped in asterisks: `"کارهای *گرافیکی*"`. */
  text: string | null | undefined
  /** Class of the highlighted part. Defaults to the accent colour. */
  className?: string
}

export const Highlight = ({ text, className = 'acc' }: HighlightProps) => (
  <>
    {parseHighlight(text).map((part, index) =>
      part.highlighted ? (
        <span className={className} key={index}>
          {part.text}
        </span>
      ) : (
        <Fragment key={index}>{part.text}</Fragment>
      ),
    )}
  </>
)
