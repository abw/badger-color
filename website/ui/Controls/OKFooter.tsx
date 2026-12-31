import Theme from '@/site/Theme'
import { Button } from '@abw/badger-react-ui'

const OKFooter = ({ close }: { close: () => void }) =>
  <footer className="text-right mar-t-8">
    <Button
      color={Theme.colors.ok}
      text="OK"
      iconRight="check"
      onClick={close}
    />
  </footer>

export default OKFooter
