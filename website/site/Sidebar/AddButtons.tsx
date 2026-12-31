import { Button } from '@abw/badger-react-ui'
import Theme from '../Theme'

type AddButtonsProps = {
  uploadLabel: string
  onUpload: () => void
  addLabel: string
  onAdd: () => void
}

// The tooltips are on the right so that they open towards the middle of the
// sidebar.  Anything that goes over the edge is clipped, because it scrolls.
const AddButtons = ({
  uploadLabel,
  onUpload,
  addLabel,
  onAdd
}: AddButtonsProps) =>
  <div className="smaller flex gap-2">
    <Button
      color="violet"
      icon="upload"
      onClick={onUpload}
      data-tooltip="bottom right"
      aria-label={uploadLabel}
    />
    <Button
      color={Theme.colors.add}
      icon="plus"
      onClick={onAdd}
      data-tooltip="bottom right"
      aria-label={addLabel}
    />
  </div>

export default AddButtons
