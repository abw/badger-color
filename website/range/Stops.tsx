import Theme from '@/site/Theme'
import { Button, useToggle } from '@abw/badger-react-ui'
import { useRange } from '@/palettes/useRange'
import StopSwatches from './StopSwatches'

const toggleOptions = [
  {
    text: '',
    value: 'edit',
    icon: 'pen',
    'data-tooltip': 'top right',
    'aria-label': 'Click on swatch to edit'
  },
  {
    text: '',
    value: 'lock',
    icon: 'locked',
    'data-tooltip': 'top right',
    'aria-label': 'Click on swatch to lock'
  },
]

const Stops = () => {
  const { palette, range, saveRange, resetStops } = useRange()
  const [option, Toggle] = useToggle({ options: toggleOptions })
  return (
    <>
      <div className="flex space end mar-b-2 mar-t-4">
        <h3>Stops</h3>
        <div className="small flex">
          <Toggle/>
          <Button
            iconLeft="undo"
            text="Stops"
            color={Theme.colors.undo}
            onClick={resetStops}
            data-tooltip="top right"
            aria-label="Reset all stops"
            className="mar-l-2 wd-7"
          />
          <Button
            icon="arrow-up"
            color={Theme.colors.commit}
            className="mar-l-2 icon"
            onClick={() => saveRange(palette, range)}
            data-tooltip="top right"
            aria-label="Copy all stops into current range"
          />
        </div>
      </div>
      <StopSwatches clickToEdit={option.value === 'edit'}/>
    </>
  )
}

export default Stops
