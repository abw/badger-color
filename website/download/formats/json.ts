import { toJSON } from '@/lib/utils'
import type { DownloadFormat } from '../types'

const json: DownloadFormat = {
  name:   'json',
  text:   'JSON - the palette data, which can be uploaded again',
  order:  1,
  suffix: '.json',
  hasBrandColor: false,
  create: ({ palette }) => toJSON(palette)
}

export default json
