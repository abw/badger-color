import type { ReactNode } from 'react'
import { Theme } from '@abw/badger-react-ui'
import config from './config'

const ThemeProvider = ({ children }: { children: ReactNode }) =>
  <Theme.Provider {...config}>
    {children}
  </Theme.Provider>

export default ThemeProvider
