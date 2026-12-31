import { Provider } from './Context'
import type { EditorProps } from './Context'
import Controls from './Controls'
import CurveInputs from './CurveInputs'
import Graph from './Graph'
import Header from './Header'

const Editor = (props: EditorProps) =>
  <Provider {...props}>
    <div className="editor">
      <Header/>
      <Graph/>
      <CurveInputs/>
      <Controls/>
    </div>
  </Provider>

export default Editor
