import { hslToCSS } from './color.js'

// CSS custom properties for a range, e.g. { '--color-50': 'hsl(...)', ... }
export function rangeCSSItems(range, { uri=range.uri }={}) {
  const stop50 = range.stops[50]
  return Object.entries(range.stops).reduce(
    (items, [stop, color]) => {
      items[`--${uri}-${stop}`] = hslToCSS(color)
      return items
    },
    {
      [`--${uri}`]: hslToCSS(stop50),
      [`--${uri}-hue`]: stop50.h,
    }
  )
}
