import type { PlanBucket, Task } from '../types'
import { addDays, isoWeekKey, monthKey } from './dates'

export function tasksForBucket(tasks: Task[], bucket: PlanBucket, focusDate: string): Task[] {
  const tomorrow = addDays(focusDate, 1)
  const wk = isoWeekKey(focusDate)
  const mk = monthKey(focusDate)
  return tasks.filter((t) => {
    if (t.bucket !== bucket) return false
    switch (bucket) {
      case 'today':
        return t.targetDate === focusDate
      case 'tomorrow':
        return t.targetDate === tomorrow
      case 'week':
        return isoWeekKey(t.targetDate) === wk
      case 'month':
        return monthKey(t.targetDate) === mk
      default:
        return false
    }
  })
}

/** Tasks that surface when a given day is selected on the calendar (for heatmap & recap). */
export function tasksApplyingToDay(tasks: Task[], dateKey: string): Task[] {
  const wk = isoWeekKey(dateKey)
  const mk = monthKey(dateKey)
  return tasks.filter((t) => {
    if (t.bucket === 'today' || t.bucket === 'tomorrow') {
      return t.targetDate === dateKey
    }
    if (t.bucket === 'week') {
      return isoWeekKey(t.targetDate) === wk
    }
    return monthKey(t.targetDate) === mk
  })
}

export function completionRatioForDay(tasks: Task[], dateKey: string): { total: number; done: number } {
  const list = tasksApplyingToDay(tasks, dateKey)
  const total = list.length
  const done = list.filter((t) => t.done).length
  return { total, done }
}
