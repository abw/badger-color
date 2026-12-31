import Theme from '@/site/Theme'
import ControlDialog from '@/ui/Controls/ControlDialog'
import EditForm from './EditForm'

const Edit = () =>
  <ControlDialog
    icon="pen"
    color={Theme.colors.edit}
    label="Edit range metadata"
    title="Edit Range Metadata"
    tooltip="top right"
  >
    { close => <EditForm close={close}/> }
  </ControlDialog>

export default Edit
