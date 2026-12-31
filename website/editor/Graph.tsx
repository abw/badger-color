import { useEditor } from './Context'
import Curve from './Curve'
import Grid from './Grid'
import Master from './Master'
import StopLines from './StopLines'
import Stops from './Stops'

const Graph = () => {
  const { svgRef, showCurve, showStops } = useEditor()
  return (
    <svg viewBox="-10 -10 130 120" className="graph">
      <g transform="matrix(1 0 0 -1 0 100)" ref={svgRef}>
        <Grid/>
        { showStops && <Stops/> }
        { showCurve && <Curve/> }
        <StopLines/>
        <Master/>
      </g>
    </svg>
  )
}

export default Graph
