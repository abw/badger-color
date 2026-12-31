import { describe, expect, test } from 'vitest'
import {
  approximateCurvesFromStops, colorToHSL, hslToCSS, hslToGrey, hslToHex,
  hslToLuminance, interpolate5Stops, isLight, setHex, stopsFromCurves, rangeCSSItems
} from '@/lib/utils'
import type { Ranges } from '@/lib/types'
import badgerCSS from '@/config/palette/badger-css.json'

describe('color', () => {
  test('should convert between hex and HSL', () => {
    expect(colorToHSL('#ff0000')).toEqual({ h: 0, s: 100, l: 50 })
    expect(hslToHex({ h: 0, s: 100, l: 50 })).toBe('#ff0000')
    expect(hslToCSS({ h: 206, s: 84, l: 46 })).toBe('hsl(206 84% 46%)')
  })

  test('should treat greys as having a hue of 0', () => {
    expect(colorToHSL('#808080')).toEqual({ h: 0, s: 0, l: 50 })
  })

  test('should calculate luminance', () => {
    expect(hslToLuminance({ h: 0, s: 0, l: 100 })).toBe(1)
    expect(hslToGrey({ h: 0, s: 0, l: 0 })).toBe('#000000')
  })

  test('should not change the lightness of a grey', () => {
    for (const l of [0, 1, 20, 50, 80, 100]) {
      const grey = { h: 0, s: 0, l }
      expect(hslToGrey(grey)).toBe(hslToHex(grey))
    }
  })

  test('should choose the text color with the most contrast', () => {
    expect(isLight({ h: 0, s: 0, l: 45 })).toBe(false)
    expect(isLight({ h: 0, s: 0, l: 50 })).toBe(true)
    expect(isLight({ h: 60, s: 100, l: 50 })).toBe(true)
    expect(isLight({ h: 240, s: 100, l: 50 })).toBe(false)
  })

  test('should match the hex values saved in the Badger CSS palette', () => {
    for (const range of Object.values(badgerCSS.ranges as unknown as Ranges)) {
      for (const stop of Object.values(range.stops)) {
        expect(hslToHex(stop)).toBe(stop.hex)
      }
    }
  })

  test('should set hex', () => {
    expect(setHex({ h: 120, s: 100, l: 50 }).hex).toBe('#00ff00')
  })

  test('should interpolate the 5s', () => {
    const stops = Object.fromEntries(
      [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
        .map( n => [n, setHex({ h: 10, s: 50, l: n })] )
    )
    interpolate5Stops(stops)
    expect(Object.keys(stops)).toHaveLength(21)
    expect(stops[45]).toMatchObject({ h: 10, s: 50, l: 45 })
  })

  test('should go from stops to curves and back', () => {
    const curves = {
      h: { min: 200, max: 200, minControl: { x: 30, y: 200 }, maxControl: { x: 70, y: 200 } },
      s: { min: 70, max: 70, minControl: { x: 30, y: 70 }, maxControl: { x: 70, y: 70 } },
      l: { min: 0, max: 100, minControl: { x: 30, y: 30 }, maxControl: { x: 70, y: 70 } },
    }
    const stops = stopsFromCurves(curves)
    expect(Object.keys(stops)).toHaveLength(21)
    expect(stops[50]).toMatchObject({ h: 200, s: 70, l: 50 })
    expect(approximateCurvesFromStops(stops)).toEqual(curves)
  })

  test('should define CSS properties for a range', () => {
    const stops = { 50: { h: 1, s: 2, l: 3, hex: '#000000' } }
    expect(rangeCSSItems({ stops }, { uri: 'color' })).toEqual({
      '--color':     'hsl(1 2% 3%)',
      '--color-hue': 1,
      '--color-50':  'hsl(1 2% 3%)'
    })
  })
})
