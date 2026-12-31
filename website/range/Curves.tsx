import Theme from '@/site/Theme'
import { Button } from '@abw/badger-react-ui'
import { useRange } from '@/palettes/useRange'
import CurveSwatches from './CurveSwatches'

const Curves = () => {
  const { resetCurves, curvesToStops } = useRange()
  return (
    <>
      <div className="flex space end mar-b-2 mar-t-4">
        <h3>Curves</h3>
        <div className="small">
          <Button
            iconLeft="undo"
            text="Curves"
            color={Theme.colors.undo}
            onClick={resetCurves}
            data-tooltip="top right"
            aria-label="Reset all curves"
            className="wd-7"
          />
          <Button
            icon="arrow-up"
            color={Theme.colors.commit}
            className="mar-l-2 icon"
            onClick={curvesToStops}
            data-tooltip="top right"
            aria-label="Use all curves to set stops"
          />
        </div>
      </div>
      <CurveSwatches/>
    </>
  )
}

export default Curves
