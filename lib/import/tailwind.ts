// Utility function to import colors in the format used by Tailwind.css
// https://github.com/tailwindlabs/tailwindcss/blob/master/src/public/colors.js
import { approximateCurvesFromStops, colorToHSL, interpolate5Stops } from '../utils/color.ts'
import type { Range, Stops } from '../types.ts'

export type TailwindRange = Record<number, string>            // e.g. { 50: '#fef2f2' }
export type TailwindColors = Record<string, TailwindRange>    // keyed by name

export const convertAllTailwindRangesToHSL = (ranges: TailwindColors) =>
  Object.fromEntries(
    Object.entries(ranges).map(
      ([name, swatches]) => [name, convertTailwindRangeToHSL(name, swatches)]
    )
  )

export function convertTailwindRangeToHSL(
  name: string,
  swatches: TailwindRange
): Omit<Range, 'uri'> {
  const stops: Stops = { }
  Object.entries(swatches).forEach(
    ([stop, color]) => {
      // convert tailwind stops to a lightness stop percentage
      // from: 50 (lightest) -> 950 (darkest)
      // to:   95 (lightest) ->   5 (darkest)
      const n = 100 - parseInt(stop) / 10
      stops[n] = {
        hex: color,
        ...colorToHSL(color)
      }
    }
  )

  // It looks like color 5 (950) and 95 (50) are really the end points
  stops[0]   = stops[5]
  stops[100] = stops[95]
  delete stops[5]
  delete stops[95]

  interpolate5Stops(stops)
  return {
    name,
    stops,
    curves: approximateCurvesFromStops(stops)
  }
}
