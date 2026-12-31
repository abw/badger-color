import { generateSCSS } from '@abw/badger-palette/generate'
import { SCRIPT } from '../constants'
import type { DownloadFormat } from '../types'

const scss: DownloadFormat = {
  name:   'scss',
  text:   'SCSS - a zip of files to configure Badger CSS',
  order:  4,
  suffix: '-scss.zip',
  hasBrandColor: true,
  create: async options => {
    const files = generateSCSS({ ...options, script: SCRIPT })
    const { downloadZip } = await import('client-zip')
    return downloadZip(
      files.map( ({ path, text }) => ({ name: path, input: text }) )
    ).blob()
  }
}

export default scss
