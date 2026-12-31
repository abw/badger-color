import { useNavigate } from 'react-router-dom'
import { URLS } from '@/site/URLS'
import { usePalettes } from '@/palettes/Context'
import Clipboard from '@/ui/Controls/Clipboard'
import Clone from '@/ui/Controls/Clone'
import Download from '@/ui/Controls/Download'
import Examples from '@/ui/Controls/Examples'
import Share from '@/ui/Controls/Share'
import Help from './Help'
import type { Palette } from '@/lib/types'

const Controls = ({ palette }: { palette: Palette }) => {
  const navigate = useNavigate()
  const { clonePalette } = usePalettes()
  const onClone = () =>
    navigate(URLS.palette.home(clonePalette(palette).uri))

  return (
    <div className="controls text-right mar-l-2 mar-t-2 flex gap-2">
      <Clone type="palette" onClick={onClone}/>
      <Examples
        label="View examples using this palette"
        title="Palette Examples"
        ranges={Object.values(palette.ranges)}
      />
      <Share palette={palette}/>
      <Clipboard
        label="Copy palette data to clipboard"
        data={palette}
      />
      <Download
        label="Download data for this palette"
        name={palette.uri}
        data={palette}
      />
      <Help/>
    </div>
  )
}

export default Controls
