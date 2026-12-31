import Info from './Info'

// How much more black could this be?  The answer is none, none more black.
export const Black = () =>
  <div
    className="dark swatch black"
    style={{ backgroundColor: '#000' }}
    data-tooltip="bottom"
  >
    <Info
      stop="B"
      color={{ hex: '#000000', h: 0, s: 0, l: 0 }}
      showStop
    />
  </div>

export default Black
