import Theme from '@/site/Theme'
import ButtonHelp from '@/help/ButtonHelp'
import HelpControl from '@/ui/Controls/Help'

const Help = () =>
  <HelpControl
    label="Help for palette controls"
    title="Palette Help"
  >
    <h3 className="mar-b-3">Palette Controls</h3>
    <ButtonHelp
      color={Theme.colors.delete}
      icon="trash"
      text="Delete the current palette"
      subtext="(you will be asked for confirmation)"
    />
    <ButtonHelp
      color={Theme.colors.edit}
      icon="pen"
      text="Edit palette details"
    />
    <ButtonHelp
      color={Theme.colors.clone}
      icon="clone"
      text="Clone the current palette"
    />
    <ButtonHelp
      color={Theme.colors.examples}
      icon="eye"
      text="View UI examples"
    />
    <ButtonHelp
      color={Theme.colors.share}
      icon="link"
      text="Copy a link to share this palette"
      subtext="(anyone who opens it gets their own copy as it is now)"
    />
    <ButtonHelp
      color={Theme.colors.clipboard}
      icon="clipboard"
      text="Copy palette data to clipboard"
    />
    <ButtonHelp
      color={Theme.colors.download}
      icon="download"
      text="Download the palette as JSON, CSS, Tailwind or SCSS"
    />
    <ButtonHelp
      color={Theme.colors.help}
      icon="info"
      text="This help"
    />
  </HelpControl>

export default Help
