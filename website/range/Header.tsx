import { useRange } from '@/palettes/useRange'
import Controls from './Controls'

const Header = () => {
  const { range } = useRange()
  return (
    <header>
      <div className="flex space end stack-tablet">
        <h2>{range.name}</h2>
        <Controls/>
      </div>
    </header>
  )
}

export default Header
