import { fail } from '@abw/badger-utils'
import { usePalette } from './usePalette'

// For components in the range editor, where there's always a selected range
export function useRange() {
  const palette    = usePalette()
  const range      = palette.range ?? fail('No range selected')
  const savedRange = palette.savedRange ?? fail('Selected range is not in the palette')
  return { ...palette, range, savedRange }
}
