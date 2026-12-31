import Header   from './Header'
import Sidebar  from './Sidebar'
import Footer   from './Footer'
import SharedPalette from '@/share/SharedPalette'
import { Outlet } from 'react-router-dom'
import { useTheme } from '@abw/react-night-and-day'

const Layout = () => {
  const { theme, variant } = useTheme()
  return (
    <div id="site" className={`${theme} ${variant}`}>
      <Header/>
      <div id="app">
        <aside>
          <Sidebar/>
        </aside>
        <main>
          <Outlet/>
        </main>
      </div>
      <Footer/>
      <SharedPalette/>
    </div>
  )
}

export default Layout
