import Theme from '@/site/Theme'
import { toJSON } from '@/lib/utils'
import TickButton from './TickButton'
import type { ControlButtonProps } from './ControlButton'

type ClipboardProps = Pick<ControlButtonProps, 'label' | 'tooltip'> & {
  data: unknown
}

const Clipboard = ({ data, ...props }: ClipboardProps) =>
  <TickButton
    icon="clipboard"
    color={Theme.colors.clipboard}
    action={() => navigator.clipboard.writeText(toJSON(data))}
    {...props}
  />

export default Clipboard
