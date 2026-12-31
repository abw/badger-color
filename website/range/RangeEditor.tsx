import Editor from '@/editor/index'
import Header from './Header'
import CurrentSwatches from './CurrentSwatches'
import Stops from './Stops'
import Curves from './Curves'

const RangeEditor = () =>
  <section className="range">
    <Header/>
    <h3>Current</h3>
    <CurrentSwatches/>
    <Stops/>
    <Curves/>
    <div className="range-editor">
      <div className="grid-3 gap-6 stack-desktop mar-t-2">
        <Editor curveName="h" title="Hue" scale={359}/>
        <Editor curveName="s" title="Saturation"/>
        <Editor curveName="l" title="Lightness"/>
      </div>
    </div>
  </section>

export default RangeEditor
