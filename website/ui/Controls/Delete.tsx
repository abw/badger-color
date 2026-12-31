import Theme from '@/site/Theme'
import { Button } from '@abw/badger-react-ui'
import ControlDialog from './ControlDialog'
import type { ControlButtonProps } from './ControlButton'

type DeleteProps = Pick<ControlButtonProps, 'tooltip'> & {
  type: string              // e.g. 'palette'
  onDelete: () => void
}

const Delete = ({ type, onDelete, tooltip }: DeleteProps) =>
  <ControlDialog
    icon="trash"
    color={Theme.colors.delete}
    label={`Delete this ${type}`}
    title={<h2 className="mar-v-none">Delete <span className="text-capitalize">{type}</span>?</h2>}
    tooltip={tooltip}
  >
    { close =>
      <>
        <p className="large">
          Are you sure you want to delete this {type}?
        </p>
        <footer className="flex space mar-t-8">
          <Button
            color={Theme.colors.cancel}
            text="Cancel"
            iconRight="cross"
            onClick={close}
            outline
          />
          <Button
            color={Theme.colors.delete}
            text="Delete"
            iconRight="trash"
            onClick={onDelete}
          />
        </footer>
      </>
    }
  </ControlDialog>

export default Delete
