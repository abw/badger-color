import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider as NightAndDay } from '@abw/react-night-and-day'
import { PalettesProvider } from '@/palettes/Context'
import { SIDEBAR } from '@/site/Constants'
import Router from '@/site/Router'
import ThemeProvider from '@/theme/Provider'
import prepareIconLibrary from '@/ui/Icons'
import './styles/website.scss'

prepareIconLibrary()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NightAndDay storageKey="theme" defaultVariant={SIDEBAR}>
      <ThemeProvider>
        <PalettesProvider>
          <RouterProvider router={Router}/>
        </PalettesProvider>
      </ThemeProvider>
    </NightAndDay>
  </StrictMode>,
)
