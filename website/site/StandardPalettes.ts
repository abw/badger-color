import badgercss from '@/config/palette/badger-css.json'
import colar     from '@/config/palette/colar.json'
import tailwind  from '@/config/palette/tailwind.json'
import { parsePalette } from '@/lib/utils'

export const StandardPalettes = {
  badgerCSS: parsePalette({ ...badgercss, uri: 'badger-css' }),
  colar:     parsePalette({ ...colar,     uri: 'colar'      }),
  tailwind:  parsePalette({ ...tailwind,  uri: 'tailwind'   }),
}

export default StandardPalettes
