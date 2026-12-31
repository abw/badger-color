import { packPalette } from './pack.ts'
import type { Palette, Palettes } from '../types.ts'

// Look for a palette that's already been imported, so that opening the same
// link again doesn't add another copy.  It may have been given a different name
// if the original was in use, e.g. Sky => Sky #1.
export const findPalette = (shared: Palette, palettes: Palettes) =>
  Object.values(palettes).find(
    palette => sameName(palette.name, shared.name)
      && contents(palette) === contents(shared)
  )

const sameName = (name: string, original: string) =>
  name === original
    || name.startsWith(`${original.replace(/\s*#\d+$/, '')} #`)

const contents = (palette: Palette) => {
  const ranges = Object.fromEntries(
    Object.entries(palette.ranges).sort( ([a], [b]) => a < b ? -1 : 1 )
  )
  return JSON.stringify(
    packPalette({ ...palette, ranges, name: '-', uri: '-' })
  )
}
