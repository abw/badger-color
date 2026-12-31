import { describe, expect, test } from 'vitest'
import {
  copyPalette, copyRange, newPalette, newRange, sortRanges, unpackPalettes
} from '@/lib/utils'

describe('palettes and ranges', () => {
  test('should create a palette', () => {
    expect(newPalette()).toMatchObject({
      name: 'Palette #1', uri: 'palette-1', ranges: { }
    })
  })

  test('should create a range with every stop', () => {
    const range = newRange()
    expect(range).toMatchObject({ name: 'Range #1', uri: 'range-1' })
    expect(Object.keys(range.stops)).toHaveLength(21)
    expect(range.stops[0]).toMatchObject({ h: 200, s: 70, l: 5 })
    expect(range.stops[100]).toMatchObject({ h: 200, s: 70, l: 99 })
  })

  test('should give copies a new name', () => {
    const palette = newPalette()
    expect(copyPalette(palette, { 'palette-1': palette }).uri).toBe('palette-2')
    const range = newRange()
    expect(copyRange(range, { 'range-1': range }).uri).toBe('range-2')
  })

  test('should sort ranges by hue with greyscales last', () => {
    const range = (uri: string, h: number, greyscale = false) => ({
      ...newRange({ }, { h }), uri, name: uri, greyscale
    })
    const sorted = sortRanges({
      grey: range('grey', 5, true),
      blue: range('blue', 200),
      red:  range('red', 0),
    })
    expect(Object.keys(sorted)).toEqual(['red', 'blue', 'grey'])
    expect(sorted.blue.hue).toBe(200)
  })

  // Data saved by earlier versions of the app must always load
  test('should unpack saved palettes', () => {
    const { stops, curves } = newRange()
    const palettes = {
      old: {
        name: 'Old',
        ranges: {
          sky: {
            name: 'Sky',
            curves,
            stops: Object.fromEntries(
              Object.entries(stops).map( ([n, { h, s, l }]) => [n, { h, s, l }] )
            )
          }
        }
      }
    }
    unpackPalettes(palettes)
    expect(palettes.old).toMatchObject({
      uri: 'old',
      ranges: { sky: { uri: 'sky', hue: 200, stops } }
    })
  })
})
