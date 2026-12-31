// Check palette and range data that comes from outside the app (a file or a
// shared link) and convert it to our internal format.  Anything that we don't
// recognise is removed.  Throws an error if the data isn't valid.
import { fail } from '@abw/badger-utils'
import { ALL_STOPS, approximateCurvesFromStops, CURVE_NAMES, interpolate5Stops, setHex } from './color.ts'
import { clamp100, clamp360 } from './math.ts'
import { availableName, nameToURI } from './names.ts'
import { withHue } from './palette.ts'
import { isWebURL } from './url.ts'
import type { Curve, CurveName, Curves, Palette, Point, Range, Ranges, Stop, Stops } from '../types.ts'

type Data = Record<string, unknown>

const CLAMP: Record<CurveName, (n: number) => number> = {
  h: clamp360,
  s: clamp100,
  l: clamp100
}

const isData = (value: unknown): value is Data =>
  typeof value === 'object' && value !== null && ! Array.isArray(value)

const parseData = (value: unknown, what: string): Data =>
  isData(value)
    ? value
    : fail(`${what} is missing or invalid`)

const parseNumber = (value: unknown, what: string): number =>
  typeof value === 'number' && Number.isFinite(value)
    ? value
    : fail(`${what} is not a number`)

const parseName = (value: unknown, what: string): string =>
  typeof value === 'string' && value.trim().length
    ? value.trim()
    : fail(`${what} has no name`)

const parseText = (value: unknown): string =>
  typeof value === 'string'
    ? value.trim()
    : ''

function parseStop(value: unknown, what: string): Stop {
  const data = parseData(value, what)
  const item = (name: CurveName) =>
    CLAMP[name](parseNumber(data[name], `${what} ${name}`))
  return setHex({
    h: item('h'),
    s: item('s'),
    l: item('l'),
    ...(data.locked ? { locked: true } : { })
  })
}

function parseStops(value: unknown, what: string): Stops {
  const data  = parseData(value, `${what} stops`)
  const stops: Stops = Object.fromEntries(
    ALL_STOPS
      // the 5s can be missing, e.g. from an old file, but not the 10s
      .filter( n => n % 10 === 0 || data[n] )
      .map( n => [n, parseStop(data[n], `${what} stop ${n}`)] )
  )
  interpolate5Stops(stops)
  return stops
}

function parsePoint(value: unknown, name: CurveName, what: string): Point {
  const { x, y } = parseData(value, what)
  return {
    x: clamp100(parseNumber(x, `${what} x`)),
    y: CLAMP[name](parseNumber(y, `${what} y`))
  }
}

function parseCurve(value: unknown, name: CurveName, what: string): Curve {
  const { min, max, minControl, maxControl } = parseData(value, what)
  return {
    min:        CLAMP[name](parseNumber(min, `${what} min`)),
    max:        CLAMP[name](parseNumber(max, `${what} max`)),
    minControl: parsePoint(minControl, name, `${what} minControl`),
    maxControl: parsePoint(maxControl, name, `${what} maxControl`),
  }
}

function parseCurves(value: unknown, what: string): Curves {
  const data = parseData(value, `${what} curves`)
  return Object.fromEntries(
    CURVE_NAMES.map( name => [name, parseCurve(data[name], name, `${what} ${name} curve`)] )
  ) as Curves
}

export function parseRange(value: unknown): Range {
  const data    = parseData(value, 'The range')
  const name    = parseName(data.name, 'The range')
  const what    = `The "${name}" range`
  const stops   = parseStops(data.stops, what)
  const aliases = parseText(data.aliases)
  return withHue({
    name,
    uri: nameToURI(parseText(data.uri) || name),
    stops,
    curves: data.curves
      ? parseCurves(data.curves, what)
      : approximateCurvesFromStops(stops),
    ...(aliases ? { aliases } : { }),
    ...(data.greyscale ? { greyscale: true } : { })
  })
}

function parseRanges(value: unknown): Ranges {
  const ranges: Ranges = { }
  Object.entries(parseData(value, 'The list of ranges')).forEach(
    ([uri, data]) => {
      const range = parseRange({ uri, ...parseData(data, `The "${uri}" range`) })
      // names that only differ in their punctuation can have the same URI
      const unique = nameToURI(availableName(range.uri, ranges))
      ranges[unique] = { ...range, uri: unique }
    }
  )
  return ranges
}

export function parsePalette(value: unknown): Palette {
  const data   = parseData(value, 'The palette')
  const name   = parseName(data.name, 'The palette')
  const source = parseText(data.source)
  return {
    name,
    uri:     nameToURI(parseText(data.uri) || name),
    comment: parseText(data.comment),
    // this is displayed as a link so it must be a safe one
    source:  isWebURL(source) ? source : '',
    ranges:  parseRanges(data.ranges)
  }
}
