import { stopsFromCurves } from './color.ts'
import { nameToURI, newName } from './names.ts'
import type { Curve, Curves, Range, RangeEdits, Ranges } from '../types.ts'

const DEFAULT_H     = 200
const DEFAULT_S     = 70
const DEFAULT_MIN_L = 5
const DEFAULT_MAX_L = 99

type RangeOptions = {
  h?: number
  s?: number
}

export function newRange(ranges: Ranges = { }, options: RangeOptions = { }): Range {
  const name   = newName(ranges, { prefix: 'Range' })
  const curves = createCurves(options)
  return {
    name,
    uri:   nameToURI(name),
    stops: stopsFromCurves(curves),
    curves,
  }
}

export function copyRange(range: Range, ranges: Ranges = { }): Range {
  const name = newName(ranges, { prefix: range.name })
  return {
    ...range,
    name,
    uri: nameToURI(name),
  }
}

export const createCurves = (
  { h=DEFAULT_H, s=DEFAULT_S }: RangeOptions = { }
): Curves => ({
  h: createCurve(h, h),
  s: createCurve(s, s),
  l: createCurve(DEFAULT_MIN_L, DEFAULT_MAX_L)
})

export const createCurve = (min: number, max: number): Curve => ({
  min,
  max,
  minControl: { x: 30, y: min },
  maxControl: { x: 70, y: max }
})

// Do two ranges have the same stops and curves?
export const sameEdits = (a: RangeEdits, b: RangeEdits) =>
  editValues(a) === editValues(b)

const editValues = ({ stops, curves }: RangeEdits) =>
  JSON.stringify([
    // the hex is derived from the others, and locked can be false or missing
    Object.entries(stops).map(
      ([n, { h, s, l, locked }]) => [n, h, s, l, Boolean(locked)]
    ),
    [curves.h, curves.s, curves.l].map(
      ({ min, max, minControl, maxControl }) => [
        min, minControl.x, minControl.y,
        max, maxControl.x, maxControl.y
      ]
    )
  ])
