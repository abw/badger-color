import Theme from '@/site/Theme'
import ControlDialog from '@/ui/Controls/ControlDialog'
import EditForm from './EditForm'

const Edit = () =>
  <ControlDialog
    icon="pen"
    color={Theme.colors.edit}
    label="Edit palette metadata"
    title="Edit Palette Metadata"
  >
    { close => <EditForm close={close}/> }
  </ControlDialog>

export default Edit
