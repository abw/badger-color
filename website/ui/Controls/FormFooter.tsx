import Theme from '@/site/Theme'
import { Button } from '@abw/badger-react-ui'

type FormFooterProps = {
  close: () => void
  submit: (e: React.MouseEvent) => void
}

const FormFooter = ({ close, submit }: FormFooterProps) =>
  <footer className="flex space mar-t-8">
    <Button
      color={Theme.colors.cancel}
      text="Cancel"
      iconRight="cross"
      onClick={close}
      outline
    />
    <Button
      color={Theme.colors.save}
      text="Save"
      iconRight="check"
      onClick={submit}
    />
  </footer>

export default FormFooter
