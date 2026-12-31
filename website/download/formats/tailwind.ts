import { generateTailwind } from '@abw/badger-palette/generate'
import { SCRIPT } from '../constants'
import type { DownloadFormat } from '../types'

const tailwind: DownloadFormat = {
  name:   'tailwind',
  text:   'Tailwind - a theme for Tailwind 4, e.g. for bg-blue-500',
  order:  3,
  suffix: '-tailwind.css',
  hasBrandColor: true,
  create: options => generateTailwind({ ...options, script: SCRIPT })[0].text
}

export default tailwind
