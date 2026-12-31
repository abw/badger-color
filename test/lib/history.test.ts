import { expect, test } from 'vitest'
import {
  changeHistory, endGroup, newHistory, redoHistory, startGroup, undoHistory
} from '@/lib/utils'

test('should undo and redo', () => {
  const two = changeHistory(changeHistory(newHistory(0), 1), 2)
  const one = undoHistory(two)
  expect(one.present).toBe(1)
  expect(undoHistory(one).present).toBe(0)
  expect(undoHistory(undoHistory(one)).present).toBe(0)
  expect(redoHistory(one).present).toBe(2)
  expect(redoHistory(two)).toBe(two)
})

test('should not redo after another change', () => {
  const history = changeHistory(undoHistory(changeHistory(newHistory(0), 1)), 5)
  expect(history.future).toEqual([])
  expect(undoHistory(history).present).toBe(0)
})

test('should undo a group in one step', () => {
  let history = startGroup(changeHistory(newHistory(0), 1), 'drag')
  history = [2, 3, 4].reduce(changeHistory, history)
  history = changeHistory(endGroup(history, 'drag'), 5)
  expect(history.past).toEqual([0, 1, 4])
})

test('should only end the current group', () => {
  let history = startGroup(startGroup(newHistory(0), 'input'), 'drag')
  history = [1, 2].reduce(changeHistory, endGroup(history, 'input'))
  expect(history.past).toEqual([0])
})
