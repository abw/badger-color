import type { DownloadFormat } from './types'

type FormatModule = {
  default: DownloadFormat
}

// To add a new format, add a module to ./formats
export const formats = Object
  .values(import.meta.glob<FormatModule>('./formats/*.ts', { eager: true }))
  .map( module => module.default )
  .sort( (a, b) => a.order - b.order )

export const findFormat = (name: string) =>
  formats.find( format => format.name === name ) ?? formats[0]
