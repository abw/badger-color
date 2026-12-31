import { Model } from '@abw/react-model'
import { useOptionsState } from './state/Options'
import { usePalettesState } from './state/Palettes'
import { useRangeState } from './state/Range'
import { stopsActions } from './state/Stops'
import { curvesActions } from './state/Curves'

// All of the state for the app.  Each part is defined in a module in ./state
const PalettesModel = () => {
  const options  = useOptionsState()
  const palettes = usePalettesState()
  const range    = useRangeState(palettes)
  return {
    ...options,
    ...palettes,
    ...range,
    ...stopsActions(range),
    ...curvesActions(range),
  }
}

export const {
  Provider: PalettesProvider,
  Use: usePalettes
} = Model(PalettesModel, { name: 'Palettes' })
