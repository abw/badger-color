import { useState } from 'react'
import type { ReactNode } from 'react'
import { Modal } from '@abw/badger-react-ui'
import ControlButton, { type ControlButtonProps } from './ControlButton'

type ControlDialogProps = Omit<ControlButtonProps, 'onClick'> & {
  title: ReactNode
  children: (close: () => void) => ReactNode
}

// A control which opens a dialog.  The content is only mounted while it's
// open so that it always starts with the current data.
const ControlDialog = ({ title, children, ...props }: ControlDialogProps) => {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <ControlButton
        onClick={() => setOpen(true)}
        {...props}
      />
      { open &&
        <Modal open={open} close={close} className="text-left">
          <header>
            { typeof title === 'string'
              ? <h2 className="mar-v-none">{title}</h2>
              : title
            }
          </header>
          {children(close)}
        </Modal>
      }
    </>
  )
}

export default ControlDialog
