import Editor from '@/editor/index'
import Header from './Header'
import Current from './Current'
import Stops from './Stops'
import Curves from './Curves'
import UnsavedChanges from './UnsavedChanges'

const RangeEditor = () =>
  <section className="range">
    <Header/>
    <Current/>
    <Stops/>
    <Curves/>
    <div className="range-editor">
      <div className="grid-3 gap-6 stack-desktop mar-t-2">
        <Editor curveName="h" title="Hue" scale={359}/>
        <Editor curveName="s" title="Saturation"/>
        <Editor curveName="l" title="Lightness"/>
      </div>
    </div>
    <UnsavedChanges/>
  </section>

export default RangeEditor
