import { Button } from '@abw/badger-react-ui'

export type ControlButtonProps = {
  icon: string
  color: string
  label: string                 // tooltip and accessible name
  onClick: () => void
  tooltip?: 'top right' | 'bottom right'
}

// A button in the row of controls at the top of a palette or range
const ControlButton = ({
  icon,
  color,
  label,
  onClick,
  tooltip = 'bottom right'
}: ControlButtonProps) =>
  <Button
    icon={icon}
    color={color}
    className="icon"
    onClick={onClick}
    data-tooltip={tooltip}
    aria-label={label}
  />

export default ControlButton
