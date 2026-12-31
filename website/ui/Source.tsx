import { isWebURL } from '@/lib/utils'

// The source of a palette.  This can come from an uploaded file or a shared
// link so we only make it a link if it's safe.
const Source = ({ source }: { source: string }) =>
  isWebURL(source)
    ? <a href={source}>{source}</a>
    : <>{source}</>

export default Source
