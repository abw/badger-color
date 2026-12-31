import { now } from '@abw/badger-timestamp'
import { multiSort } from '@abw/badger-utils'
import { availableName, nameToURI, newName } from './names.ts'
import type { Palette, Palettes, Range, Ranges } from '../types.ts'

const rangeSort = multiSort('greyscale:bool hue:int')

export function newPalette(palettes: Palettes = { }): Palette {
  const name = newName(palettes, { prefix: 'Palette' })
  return {
    name,
    uri:     nameToURI(name),
    comment: `Palette created ${now().stamp()}`,
    ranges:  { }
  }
}

export function copyPalette(palette: Palette, palettes: Palettes = { }): Palette {
  const name = newName(palettes, { prefix: palette.name })
  return {
    ...palette,
    name,
    uri:     nameToURI(name),
    comment: `Palette cloned from ${palette.name} ${now().stamp()}`,
  }
}

// Prepare a palette from elsewhere, renaming it if the name is already used
export function addPalette(palette: Palette, palettes: Palettes = { }): Palette {
  const name = availableName(palette.name, palettes)
  return {
    ...palette,
    name,
    uri: nameToURI(name),
  }
}

export const withHue = (range: Range): Range =>
  ({ ...range, hue: range.stops[50].h })

export const sortRanges = (ranges: Ranges): Ranges =>
  Object.fromEntries(
    Object.values(ranges)
      .map(withHue)
      .sort(rangeSort)
      .map( range => [range.uri, range] )
  )
