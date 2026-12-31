import Theme from '@/site/Theme'
import ControlButton, { type ControlButtonProps } from './ControlButton'

type CloneProps = Pick<ControlButtonProps, 'onClick' | 'tooltip'> & {
  type: string              // e.g. 'palette'
}

const Clone = ({ type, ...props }: CloneProps) =>
  <ControlButton
    icon="clone"
    color={Theme.colors.clone}
    label={`Clone this ${type}`}
    {...props}
  />

export default Clone
