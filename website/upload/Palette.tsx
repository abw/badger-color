import { useNavigate } from 'react-router-dom'
import { parsePalette } from '@/lib/utils'
import { usePalettes } from '@/palettes/Context'
import { URLS } from '@/site/URLS'
import Upload from './Upload'

const UploadPalette = ({ close }: { close: () => void }) => {
  const navigate = useNavigate()
  const { importPalette } = usePalettes()
  return (
    <Upload
      type="Palette"
      parse={parsePalette}
      describe={
        palette =>
          <>
            Loaded <b>{palette.name}</b> palette
            with {Object.keys(palette.ranges).length} ranges.
          </>
      }
      onImport={
        palette => navigate(URLS.palette.home(importPalette(palette).uri))
      }
      close={close}
    />
  )
}

export default UploadPalette
