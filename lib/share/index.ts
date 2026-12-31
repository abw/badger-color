import { fail } from '@abw/badger-utils'
import { decode, encode } from './encode.ts'
import { packPalette, unpackPalette } from './pack.ts'
import type { Palette } from '../types.ts'

export * from './find.ts'

// The data goes after a # so that it isn't sent to the web server
const PREFIX = '#share='

export const isShareHash = (hash: string) =>
  hash.startsWith(PREFIX)

export const paletteToHash = async (palette: Palette) =>
  PREFIX + await encode(packPalette(palette))

export async function hashToPalette(hash: string): Promise<Palette> {
  const data = await decode(hash.slice(PREFIX.length))
    .catch( () => fail('The link is incomplete or damaged') )
  return unpackPalette(data)
}
