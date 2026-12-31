import { Button } from '@abw/badger-react-ui'

type TooltipButtonProps = {
  text: string
  color: string
  onClick: () => void
  tooltip: string
  iconLeft?: string
  iconRight?: string
  disabled?: boolean
}

// A button with a tooltip that also works when it's disabled, to explain why.
// Disabled buttons ignore the mouse so the tooltip has to be on the outside.
const TooltipButton = ({ tooltip, ...props }: TooltipButtonProps) =>
  <span
    data-tooltip="top right"
    aria-label={tooltip}
  >
    <Button
      aria-label={`${props.text}: ${tooltip}`}
      {...props}
    />
  </span>

export default TooltipButton
