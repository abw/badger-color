import type { Palette } from '@/lib/types'

export type DownloadOptions = {
  palette: Palette
  brandColor: string      // URI of a range
}

// Each module in ./formats exports one of these
export type DownloadFormat = {
  name: string
  text: string            // description shown to the user
  order: number           // position in the list
  suffix: string          // end of the filename, e.g. '.css'
  hasBrandColor: boolean
  create: (options: DownloadOptions) => string | Blob | Promise<string | Blob>
}
