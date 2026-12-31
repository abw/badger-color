import Theme from '@/site/Theme'
import { shareURL } from '@/share/shareURL'
import TickButton from './TickButton'
import type { Palette } from '@/lib/types'

// Safari only allows the clipboard to be used directly from a click, so it has
// to be given a promise for the link rather than waiting for it first.
const copyLink = (palette: Palette) =>
  navigator.clipboard.write([
    new ClipboardItem({
      'text/plain': shareURL(palette).then(
        url => new Blob([url], { type: 'text/plain' })
      )
    })
  ])

const Share = ({ palette }: { palette: Palette }) =>
  <TickButton
    icon="link"
    color={Theme.colors.share}
    label="Copy a link to share this palette"
    action={() => copyLink(palette)}
  />

export default Share
