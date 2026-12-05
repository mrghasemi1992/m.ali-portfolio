import type { CSSProperties } from 'react'

/** Typed inline CSS custom properties: `style={cssVars({ '--i': 2 })}`. */
export const cssVars = (vars: Record<`--${string}`, string | number>): CSSProperties =>
  vars as CSSProperties
