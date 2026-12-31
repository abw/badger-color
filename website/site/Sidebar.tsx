import Options from '@/palettes/Options'
import Menu from './Menu'
import { Standards } from './Menus'
import MyPalettes from './Sidebar/MyPalettes'

const Sidebar = () =>
  <div>
    <MyPalettes/>
    <Menu title="Standard Palettes" items={Standards}/>
    <div className="menu">
      <h3>Options</h3>
      <Options/>
    </div>
  </div>

export default Sidebar
