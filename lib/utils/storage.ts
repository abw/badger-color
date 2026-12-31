import { setHex } from './color.ts'
import { sortRanges } from './palette.ts'
import type { Palette, Palettes, Range, Ranges } from '../types.ts'

export const PALETTE_APP = 'badger-color-palette-app'
export const PALETTE_APP_BACKUP = `${PALETTE_APP}-backup`

export type PaletteApp = {
  palettes: Palettes
}

export const savePaletteApp = (app: PaletteApp) =>
  localStorage.setItem(PALETTE_APP, JSON.stringify(app))

// If any of the saved data can't be read then load what we can and keep a copy
// of the original, which would otherwise be lost the next time we save.
export function loadPaletteApp(): PaletteApp {
  const saved = localStorage.getItem(PALETTE_APP)
  const palettes: Palettes = { }
  if (! saved) {
    return { palettes }
  }

  const problem = (error: unknown) => {
    console.error(`Failed to load saved palettes.  See ${PALETTE_APP_BACKUP} in localStorage for the original data.`, error)
    localStorage.setItem(PALETTE_APP_BACKUP, saved)
  }

  try {
    Object.entries(JSON.parse(saved).palettes as Palettes).forEach(
      ([uri, palette]) => {
        try {
          palettes[uri] = unpackPalette(uri, palette)
        }
        catch (error) {
          problem(error)
        }
      }
    )
  }
  catch (error) {
    problem(error)
  }
  return { palettes }
}

// Data saved by earlier versions may not have the URIs, hues or hex values
export const unpackPalette = (uri: string, palette: Palette): Palette => ({
  ...palette,
  uri,
  ranges: unpackRanges(palette.ranges)
})

export const unpackRanges = (ranges: Ranges): Ranges =>
  sortRanges(
    Object.fromEntries(
      Object.entries(ranges).map(
        ([uri, range]) => [uri, unpackRange(uri, range)]
      )
    )
  )

const unpackRange = (uri: string, range: Range): Range => ({
  ...range,
  uri: range.uri || uri,
  stops: Object.fromEntries(
    Object.entries(range.stops).map(
      ([n, stop]) => [n, setHex({ ...stop })]
    )
  )
})
