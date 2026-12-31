import Theme from '@/site/Theme'
import { now } from '@abw/badger-timestamp'
import { download, toJSON } from '@/lib/utils'
import TickButton from './TickButton'
import type { ControlButtonProps } from './ControlButton'

type DownloadProps = Pick<ControlButtonProps, 'label' | 'tooltip'> & {
  data: unknown
  name: string     // start of the filename, the date and time are added
}

const Download = ({ data, name, ...props }: DownloadProps) =>
  <TickButton
    icon="download"
    color={Theme.colors.download}
    action={() => download(toJSON(data), `${name}-${now().kebab()}.json`)}
    {...props}
  />

export default Download
