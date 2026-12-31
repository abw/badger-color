import { useState } from 'react'
import { sleep } from '@abw/badger-utils'
import ControlButton, { type ControlButtonProps } from './ControlButton'

type TickButtonProps = Omit<ControlButtonProps, 'onClick'> & {
  action: () => unknown    // can return a promise
}

// A control which shows a tick for a couple of seconds after it has worked
const TickButton = ({ action, icon, ...props }: TickButtonProps) => {
  const [done, setDone] = useState(false)
  const onClick = async () => {
    await action()
    setDone(true)
    await sleep(2000)
    setDone(false)
  }
  return (
    <ControlButton
      icon={done ? 'check' : icon}
      onClick={onClick}
      {...props}
    />
  )
}

export default TickButton
