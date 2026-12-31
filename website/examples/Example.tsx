import type { ReactNode } from 'react'

type ExampleProps = {
  title: string
  children: ReactNode
}

const Example = ({ title, children }: ExampleProps) =>
  <div className="example">
    <h3>{title}</h3>
    {children}
  </div>

export default Example
