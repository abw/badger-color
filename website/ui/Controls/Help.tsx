import type { ReactNode } from 'react'
import Theme from '@/site/Theme'
import ControlDialog from './ControlDialog'
import OKFooter from './OKFooter'
import type { ControlButtonProps } from './ControlButton'

type HelpProps = Pick<ControlButtonProps, 'label' | 'tooltip'> & {
  title: string
  children: ReactNode
}

const Help = ({ children, ...props }: HelpProps) =>
  <ControlDialog
    icon="info"
    color={Theme.colors.help}
    {...props}
  >
    { close =>
      <>
        {children}
        <OKFooter close={close}/>
      </>
    }
  </ControlDialog>

export default Help
