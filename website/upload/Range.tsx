import { useNavigate } from 'react-router-dom'
import { parseRange } from '@/lib/utils'
import { usePalettes } from '@/palettes/Context'
import { URLS } from '@/site/URLS'
import Upload from './Upload'
import type { Palette } from '@/lib/types'

type UploadRangeProps = {
  palette: Palette          // the palette to add the range to
  close: () => void
}

const UploadRange = ({ palette, close }: UploadRangeProps) => {
  const navigate = useNavigate()
  const { importRange } = usePalettes()
  return (
    <Upload
      type="Range"
      parse={parseRange}
      describe={range => <>Loaded <b>{range.name}</b> range.</>}
      onImport={
        range => navigate(
          URLS.palette.range(palette.uri, importRange(palette, range).uri)
        )
      }
      close={close}
    />
  )
}

export default UploadRange
