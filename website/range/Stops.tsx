import Theme from '@/site/Theme'
import { Button, useToggle } from '@abw/badger-react-ui'
import { useRange } from '@/palettes/useRange'
import TooltipButton from '@/ui/TooltipButton'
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
  const { palette, range, unsaved, saveRange, resetStops } = useRange()
  const [option, Toggle] = useToggle({ options: toggleOptions })
  return (
    <>
      <div className="flex space end mar-b-2 mar-t-4">
        <h3>Stops</h3>
        <div className="small flex gap-2">
          <Toggle/>
          <Button
            iconLeft="undo"
            text="Stops"
            color={Theme.colors.undo}
            onClick={resetStops}
            data-tooltip="top right"
            aria-label="Reset all stops"
            className="wd-7"
          />
          <TooltipButton
            text="Save"
            iconLeft="arrow-up"
            color={Theme.colors.save}
            onClick={() => saveRange(palette, range)}
            tooltip={
              unsaved
                ? 'Save the stops and curves in the current range'
                : 'No changes to save'
            }
            disabled={! unsaved}
          />
        </div>
      </div>
      <StopSwatches clickToEdit={option.value === 'edit'}/>
    </>
  )
}

export default Stops
