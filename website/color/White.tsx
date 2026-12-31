import Info from './Info'

export const White = () =>
  <div
    className="light swatch white"
    style={{ backgroundColor: '#fff' }}
    data-tooltip="bottom"
  >
    <Info
      stop="W"
      color={{ hex: '#FFFFFF', h: 0, s: 0, l: 100 }}
      showStop
    />
  </div>

export default White
