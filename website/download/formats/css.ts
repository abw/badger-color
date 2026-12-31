import { generateCSS } from '@abw/badger-palette/generate'
import { SCRIPT } from '../constants'
import type { DownloadFormat } from '../types'

const css: DownloadFormat = {
  name:   'css',
  text:   'CSS - a single file with variables and classes for all the colors',
  order:  2,
  suffix: '.css',
  hasBrandColor: true,
  create: options => generateCSS({ ...options, script: SCRIPT })[0].text
}

export default css
