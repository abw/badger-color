import { paletteToHash } from '@/lib/share/index'
import type { Palette } from '@/lib/types'

// Links go to the home page because it's the only one that GitHub Pages can
// serve without redirecting, which would lose the data.
export const shareURL = async (palette: Palette) =>
  new URL(import.meta.env.BASE_URL, location.origin) + await paletteToHash(palette)
