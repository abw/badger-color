// Convert a palette to and from the compact format used in shared links.  It's
// an array with no property names in it, and it leaves out anything that can
// be worked out from the rest.  Old links must carry on working so any change
// to the format needs a new version number.
import { fail, isArray } from '@abw/badger-utils'
import { ALL_STOPS, CURVE_NAMES } from '../utils/color.ts'
import { parsePalette } from '../utils/parse.ts'
import type { Curve, CurveName, Palette, Range } from '../types.ts'

export const VERSION = 2

export const packPalette = (palette: Palette) => {
  // make sure that nothing is missing, e.g. from an old palette
  const { name, uri, comment, source, ranges } = parsePalette(palette)
  return [
    VERSION, name, uri, comment, source,
    Object.values(ranges).map(packRange)
  ]
}

const packRange = ({ name, uri, aliases, greyscale, stops, curves }: Range) => [
  name, uri, aliases ?? '', greyscale ? 1 : 0,
  // all the hues, then the saturations, etc., as similar values compress better
  CURVE_NAMES.map( item => ALL_STOPS.map( n => stops[n][item] ) ),
  ALL_STOPS.filter( n => stops[n].locked ),
  CURVE_NAMES.map( item => packCurve(curves[item]) )
]

const packCurve = ({ min, minControl, max, maxControl }: Curve) => [
  min, minControl.x, minControl.y,
  max, maxControl.x, maxControl.y
]

// The data could be anything, so this only puts it back into the right shape
// and leaves it to parsePalette() to check it.
export function unpackPalette(data: unknown): Palette {
  const [version, name, uri, comment, source, ranges] = list(data)
  if (version !== VERSION) {
    fail('It was made by a different version of Badger Color')
  }
  return parsePalette({
    name, uri, comment, source,
    ranges: Object.fromEntries(
      list(ranges).map(unpackRange).map( range => [range.uri, range] )
    )
  })
}

function unpackRange(data: unknown) {
  const [name, uri, aliases, greyscale, values, locked, curves] = list(data)
  const items  = list(values).map(list)
  const locks  = list(locked)
  return {
    name, uri, aliases, greyscale,
    stops: Object.fromEntries(
      ALL_STOPS.map(
        (n, i) => [n, { ...byName(items.map( item => item[i] )), locked: locks.includes(n) }]
      )
    ),
    curves: byName(list(curves).map(unpackCurve))
  }
}

function unpackCurve(data: unknown) {
  const [min, minX, minY, max, maxX, maxY] = list(data)
  return {
    min, minControl: { x: minX, y: minY },
    max, maxControl: { x: maxX, y: maxY }
  }
}

const list = (data: unknown): unknown[] =>
  isArray(data)
    ? data as unknown[]
    : fail('The palette data is invalid')

const byName = (values: unknown[]) =>
  Object.fromEntries(
    CURVE_NAMES.map( (name, i) => [name, values[i]] )
  ) as Record<CurveName, unknown>
