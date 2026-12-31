// Undo and redo for any value which is replaced rather than modified

const MAX_STEPS = 200

export type History<T> = {
  past: T[]
  present: T
  future: T[]
  group?: string      // id for a series of changes which are undone together
  grouped?: boolean   // the group has already added a step
}

export const newHistory = <T>(present: T): History<T> =>
  ({ past: [], present, future: [] })

export const changeHistory = <T>(history: History<T>, present: T): History<T> =>
  history.grouped
    ? { ...history, present, future: [] }
    : {
        ...history,
        past:    [...history.past, history.present].slice(-MAX_STEPS),
        present,
        future:  [],
        grouped: history.group !== undefined
      }

export const undoHistory = <T>(history: History<T>): History<T> =>
  history.past.length
    ? {
        ...history,
        past:    history.past.slice(0, -1),
        present: history.past[history.past.length - 1],
        future:  [history.present, ...history.future],
        grouped: false
      }
    : history

export const redoHistory = <T>(history: History<T>): History<T> =>
  history.future.length
    ? {
        ...history,
        past:    [...history.past, history.present],
        present: history.future[0],
        future:  history.future.slice(1),
        grouped: false
      }
    : history

// All the changes between the start and end of a group, e.g. while dragging a
// point, are a single step.
export const startGroup = <T>(history: History<T>, group: string): History<T> =>
  ({ ...history, group, grouped: false })

// Another group may have started before this one ends, e.g. an input isn't
// blurred until after the pointer is pressed on something else.
export const endGroup = <T>(history: History<T>, group: string): History<T> =>
  history.group === group
    ? { ...history, group: undefined, grouped: false }
    : history
