import Layout   from './Layout'
import Palette  from '@/palette/index'
import Main     from '@/palette/Main'
import Range    from '@/range/index'
import { createBrowserRouter } from 'react-router-dom'
import type { ComponentType } from 'react'

type Page = {
  default: ComponentType
}

const ROUTES = import.meta.glob<Page>('../pages/**/[a-z]*.tsx', { eager: true })
const routes = Object.entries(ROUTES).map(
  ([route, module]) => ({
    path: route
      .replace(/^[./]*pages/, '')
      .replace(/\.tsx$/, '')
      .replace(/index$/, '')
      .replace(/^\//, ''),
    Component: module.default
  })
)

const Router = createBrowserRouter(
  [
    {
      path:     '/*',
      element:  <Layout/>,
      children: [
        ...routes,
        {
          path: 'palette/:puri/*',
          element: <Palette/>,
          children: [
            {
              index: true,
              element: <Main/>,
            },
            {
              path: 'range/:ruri/*',
              element: <Range/>,
            }
          ]
        }
      ]
    }
  ],
  {
    basename: import.meta.env.BASE_URL
  }
)

export default Router
