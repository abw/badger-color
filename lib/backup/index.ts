// Save all of the user's palettes in one file, and restore them from it
import { fail, isObject } from '@abw/badger-utils'
import { findPalette } from '../share/find.ts'
import { addPalette } from '../utils/palette.ts'
import { parsePalette } from '../utils/parse.ts'
import type { Palette, Palettes } from '../types.ts'

const TYPE    = 'badger-color-backup'
const VERSION = 1

export const createBackup = (palettes: Palettes) =>
  ({ type: TYPE, version: VERSION, palettes })

// Throws an error if it isn't valid
export function parseBackup(value: unknown): Palette[] {
  const { type, version, palettes } = (isObject(value) ? value : { }) as Record<string, unknown>
  if (type !== TYPE || ! isObject(palettes)) {
    fail('It is not a backup of all your palettes')
  }
  if (version !== VERSION) {
    fail('It was made by a different version of Badger Color')
  }
  return Object.entries(palettes as Record<string, unknown>).map(
    ([uri, palette]) => parseBackupPalette(uri, palette)
  )
}

function parseBackupPalette(uri: string, palette: unknown): Palette {
  try {
    return parsePalette(palette)
  }
  catch (error) {
    return fail(`Palette "${uri}": ${(error as Error).message}`)
  }
}

// Only the palettes that we don't already have
export const missingPalettes = (backup: Palette[], palettes: Palettes) =>
  backup.filter( palette => ! findPalette(palette, palettes) )

// Nothing is replaced.  If a palette has changed since the backup was made then
// we keep it and add the one from the backup with a different name.
export const restoreBackup = (backup: Palette[], palettes: Palettes): Palettes =>
  missingPalettes(backup, palettes).reduce(
    (restored, palette) => {
      const added = restored[palette.uri]
        ? addPalette(palette, restored)
        : palette
      return { ...restored, [added.uri]: added }
    },
    palettes
  )
