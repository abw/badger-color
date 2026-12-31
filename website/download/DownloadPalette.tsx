import Theme from '@/site/Theme'
import ControlDialog from '@/ui/Controls/ControlDialog'
import DownloadForm from './Form'
import type { Palette } from '@/lib/types'

// Download a palette in one of the formats defined in ./formats
const DownloadPalette = ({ palette }: { palette: Palette }) =>
  <ControlDialog
    icon="download"
    color={Theme.colors.download}
    label="Download this palette"
    title="Download Palette"
  >
    { close => <DownloadForm palette={palette} close={close}/> }
  </ControlDialog>

export default DownloadPalette
