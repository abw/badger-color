import Link from './Link'

export type MenuItem = {
  to: string
  text: string
}

type MenuProps = {
  title: string
  items: MenuItem[]
}

const Menu = ({ title, items }: MenuProps) =>
  <div className="menu">
    <h3>{title}</h3>
    { items.map(
      item => <Link key={item.to} className="item" {...item}/>
    )}
  </div>

export default Menu
