import { useNavigate } from 'react-router-dom'
import { URLS } from '@/site/URLS'
import { WITHOUT_ASKING } from '@/site/navigation'
import { copyRange } from '@/lib/utils'
import { useRange } from '@/palettes/useRange'
import Clipboard from '@/ui/Controls/Clipboard'
import Clone from '@/ui/Controls/Clone'
import Delete from '@/ui/Controls/Delete'
import Download from '@/ui/Controls/Download'
import Examples from '@/ui/Controls/Examples'
import Edit from './Edit'
import Help from './Help'

const Controls = () => {
  const navigate = useNavigate()
  const { palette, range, saveRange, deleteRange } = useRange()
  const onDelete = () => {
    deleteRange(palette, range)
    navigate(URLS.palette.home(palette.uri), WITHOUT_ASKING)
  }
  const onClone = () => {
    const clone = saveRange(palette, copyRange(range, palette.ranges))
    navigate(URLS.palette.range(palette.uri, clone.uri))
  }

  return (
    <div className="controls text-right mar-l-2 flex gap-2">
      <Delete
        type="range"
        tooltip="top right"
        onDelete={onDelete}
      />
      <Edit/>
      <Clone
        type="range"
        tooltip="top right"
        onClick={onClone}
      />
      <Examples
        label="View examples using this range"
        title="Range Examples"
        tooltip="top right"
        ranges={[range]}
      />
      <Clipboard
        label="Copy range data to clipboard"
        tooltip="top right"
        data={range}
      />
      <Download
        label="Download data for this range"
        name={`${palette.uri}-${range.uri}`}
        tooltip="top right"
        data={range}
      />
      <Help/>
    </div>
  )
}

export default Controls
