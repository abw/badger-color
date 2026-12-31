import type { Location } from 'react-router-dom'

// Options for navigate() when there's no need to ask about unsaved changes to a
// range, either because it has been deleted or because they aren't being lost
export const WITHOUT_ASKING = {
  state: { withoutAsking: true }
}

export const isWithoutAsking = ({ state }: Location) =>
  Boolean(state?.withoutAsking)
