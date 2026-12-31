import { Checkbox } from '@abw/badger-react-ui'
import { useEditor } from './Context'

const Header = () => {
  const {
    title,
    showCurve, setShowCurve,
    showStops, setShowStops,
    snap, setSnap
  } = useEditor()
  return (
    <header className="flex space middle">
      <h3 className="mar-v-none">{title}</h3>
      <div className="options small">
        <Checkbox
          text="Curve"
          checked={showCurve}
          onChange={setShowCurve}
        />
        <Checkbox
          text="Stops"
          checked={showStops}
          onChange={setShowStops}
        />
        <Checkbox
          text="Snap"
          checked={snap}
          onChange={setSnap}
        />
      </div>
    </header>
  )
}

export default Header
