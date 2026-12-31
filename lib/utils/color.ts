import chroma from 'chroma-js'
import { range as numberRange } from '@abw/badger-utils'
import { stopValueFromCurve } from './bezier.ts'
import type { CurveName, Curves, HSL, Stop, Stops } from '../types.ts'

export const CURVE_NAMES: CurveName[] = ['h', 's', 'l']
export const ALL_STOPS = numberRange(0, 100, 5)

export function colorToHSL(color: string): HSL {
  const [hue, sat, lig] = chroma(color).hsl()
  const h = isNaN(hue) ? 0 : Math.round(hue)
  const s = Math.round(sat * 100)
  const l = Math.round(lig * 100)
  return { h, s, l }
}

export const hslToChroma = ({ h, s, l }: HSL) =>
  chroma.hsl(h, s / 100, l / 100)

export const hslToHex = (hsl: HSL) =>
  hslToChroma(hsl).hex()

export const hslToLuminance = (hsl: HSL) =>
  hslToChroma(hsl).luminance()

// The luminance at which black and white text have the same WCAG contrast
const MID_LUMINANCE = Math.sqrt(1.05 * 0.05) - 0.05

// Is black text easier to read on this color than white text?
export const isLight = (hsl: HSL) =>
  hslToLuminance(hsl) > MID_LUMINANCE

// The grey with the same luminance.  Luminance is linear so it needs to have
// the sRGB gamma curve applied to convert it to a color value.
export function hslToGrey(hsl: HSL) {
  const luminance = hslToLuminance(hsl)
  const value = luminance <= 0.0031308
    ? luminance * 12.92
    : 1.055 * luminance ** (1 / 2.4) - 0.055
  const grey = Math.round(value * 255)
  return chroma(grey, grey, grey).hex()
}

export const hslToCSS = ({ h, s, l }: HSL) =>
  `hsl(${h} ${s}% ${l}%)`

export function approximateCurvesFromStops(
  stops: Stops,
  { bezierX1=30, bezierX2=70 }: { bezierX1?: number, bezierX2?: number } = { }
): Curves {
  // guesstimate a bezier curve for each of h, s and l
  const curve = (item: CurveName) => ({
    min: stops[0][item],
    max: stops[100][item],
    minControl: {
      x: bezierX1,
      y: stops[bezierX1][item]
    },
    maxControl: {
      x: bezierX2,
      y: stops[bezierX2][item]
    }
  })
  return {
    h: curve('h'),
    s: curve('s'),
    l: curve('l')
  }
}

// Add any missing 5, 15, 25, etc., stops halfway between their neighbours
export function interpolate5Stops(stops: Stops) {
  numberRange(0, 90, 10).forEach(
    n => {
      const a = stops[n]
      const b = stops[n + 10]
      const between = (item: CurveName) => Math.round((a[item] + b[item]) / 2)
      const stop: Stop = stops[n + 5] ||= {
        h: between('h'),
        s: between('s'),
        l: between('l')
      }
      stop.hex ||= hslToHex(stop)
    }
  )
}

export function addHexToStops(stops: Stops) {
  Object.values(stops).forEach(
    stop => stop.hex ||= hslToHex(stop)
  )
}

export const setHex = <S extends Stop>(stop: S): S & { hex: string } =>
  Object.assign(stop, { hex: hslToHex(stop) })

// calculate h/s/l stop values from curves
export const hslAtStopFromCurves = (stop: number, curves: Curves): Stop =>
  setHex({
    h: stopValueFromCurve(stop, curves.h),
    s: stopValueFromCurve(stop, curves.s),
    l: stopValueFromCurve(stop, curves.l),
  })

// calculate all stops from curves
export const stopsFromCurves = (curves: Curves): Stops =>
  Object.fromEntries(
    ALL_STOPS.map( stop => [stop, hslAtStopFromCurves(stop, curves)] )
  )
