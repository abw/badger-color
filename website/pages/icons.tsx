import type { CSSProperties } from 'react'
import { Button, IconLibrary } from '@abw/badger-react-ui'

const IconsPage = () =>
  <div>
    <h1>Icons</h1>
    <div className="grid-fit" style={{ '--min-width': '30px' } as CSSProperties}>
      { Object.keys(IconLibrary.icons).map(
        name =>
          <div key={name}>
            <Button icon={name}/>
            <div className="smaller">{name}</div>
          </div>
      )}
    </div>
  </div>

export default IconsPage
