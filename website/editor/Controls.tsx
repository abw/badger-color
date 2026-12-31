import Theme from '@/site/Theme'
import { Icon, Button } from '@abw/badger-react-ui'
import { useEditor } from './Context'

const Controls = () => {
  const { title, resetCurve, resetStops, curveToStops } = useEditor()
  const name = title.toLowerCase()
  return (
    <div className="controls flex space smaller middle">
      <div>
        <Button
          text="Curve"
          color={Theme.colors.undo}
          iconLeft="undo"
          className="mar-r-2 mar-b-2"
          onClick={resetCurve}
          data-tooltip="top left"
          aria-label={`Reset the ${name} curve`}
        />
        <Button
          text="Stops"
          color={Theme.colors.undo}
          iconLeft="undo"
          className="mar-b-2"
          onClick={resetStops}
          data-tooltip="top left"
          aria-label={`Reset the ${name} stops`}
        />
      </div>
      <Button
        text={<>Curve <Icon name="arrow-right" className="mar-h"/> Stops</>}
        color={Theme.colors.commit}
        className="mar-b-2"
        onClick={curveToStops}
        data-tooltip="top right"
        aria-label={`Use the ${name} curve to set the stops`}
      />
    </div>
  )
}

export default Controls
