import { fail } from '@abw/badger-utils'
import { usePalettes } from './Context'

// For components in a palette page, where there's always a selected palette
export function usePalette() {
  const palettes = usePalettes()
  const palette  = palettes.palette ?? fail('No palette selected')
  return { ...palettes, palette }
}
