import type { ReactNode } from 'react'
import { Button } from '@abw/badger-react-ui'

type ButtonHelpProps = {
  color: string
  icon: string
  text: ReactNode
  subtext?: ReactNode
}

const ButtonHelp = ({
  color,
  icon,
  text,
  subtext,
}: ButtonHelpProps) =>
  <div className="flex start gap-4 mar-b-2" style={{ minHeight: '3rem' }}>
    <Button
      color={color}
      icon={icon}
      className="icon no-focus"
    />
    <div>
      {text}
      { subtext && <div className="small">{subtext}</div> }
    </div>
  </div>

export default ButtonHelp
