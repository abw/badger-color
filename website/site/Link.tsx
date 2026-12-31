import type { CSSProperties, ReactNode } from 'react'
import { classes } from '@abw/badger-react-ui'
import { NavLink } from 'react-router-dom'

type LinkProps = {
  to: string
  text?: ReactNode
  children?: ReactNode      // used instead of text
  className?: string
  style?: CSSProperties
}

const Link = ({
  to,
  text,
  children = text,
  className,
  style,
}: LinkProps) =>
  <NavLink
    to={to}
    className={({ isActive }) => classes(className, { active: isActive })}
    style={style}
  >
    {children}
  </NavLink>

export default Link
