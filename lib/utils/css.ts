import { hslToCSS } from './color.ts'
import type { Range } from '../types.ts'

// CSS custom properties for a range, e.g. { '--color-50': 'hsl(...)', ... }
export function rangeCSSItems(
  range: Pick<Range, 'stops'>,
  { uri }: { uri: string }    // the name to use in the properties
): Record<string, string | number> {
  const stop50 = range.stops[50]
  return {
    [`--${uri}`]:     hslToCSS(stop50),
    [`--${uri}-hue`]: stop50.h,
    ...Object.fromEntries(
      Object.entries(range.stops).map(
        ([stop, color]) => [`--${uri}-${stop}`, hslToCSS(color)]
      )
    )
  }
}
