import type { Stop } from '@/lib/types'

export const Specs = ({ color }: { color: Stop }) =>
  <div className="specs">
    {color.hex}<br/>
    h:{color.h}&deg;<br/>
    s:{color.s}%<br/>
    l:{color.l}%
  </div>

export default Specs
