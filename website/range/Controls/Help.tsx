import Theme from '@/site/Theme'
import ButtonHelp from '@/help/ButtonHelp'
import HelpControl from '@/ui/Controls/Help'

const Help = () =>
  <HelpControl
    label="Help for range controls"
    title="Range Help"
    tooltip="top right"
  >
    <h3 className="mar-b-3">Range Controls</h3>
    <ButtonHelp
      color={Theme.colors.delete}
      icon="trash"
      text="Delete the current range"
      subtext="(you will be asked for confirmation)"
    />
    <ButtonHelp
      color={Theme.colors.edit}
      icon="pen"
      text="Edit range details"
    />
    <ButtonHelp
      color={Theme.colors.clone}
      icon="clone"
      text="Clone the current range"
    />
    <ButtonHelp
      color={Theme.colors.examples}
      icon="eye"
      text="View UI examples"
    />
    <ButtonHelp
      color={Theme.colors.clipboard}
      icon="clipboard"
      text="Copy range data to clipboard"
    />
    <ButtonHelp
      color={Theme.colors.download}
      icon="download"
      text="Download range data as JSON"
    />
    <ButtonHelp
      color={Theme.colors.help}
      icon="info"
      text="This help"
    />
    <h3 className="mar-b-3">Stop / Curve Controls</h3>
    <ButtonHelp
      color={Theme.colors.option}
      icon="pen"
      text="Enable click to edit swatch"
    />
    <ButtonHelp
      color={Theme.colors.option}
      icon="locked"
      text="Enable click to lock swatch"
    />
    <ButtonHelp
      color={Theme.colors.undo}
      icon="undo"
      text="Reset stops or curves to the saved range"
    />
    <ButtonHelp
      color={Theme.colors.commit}
      icon="arrow-up"
      text="Copy the curves to the stops, or save them in the range"
    />
  </HelpControl>

export default Help
