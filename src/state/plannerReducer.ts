import type { AppData, PlanBucket, Reflection, Task, TaskPriority } from '../types'
import { addDays, toDateKey } from '../lib/dates'
import { computeBadges, xpForPriority } from '../lib/game'

export type PlannerTab = PlanBucket | 'review'

export type PlannerAction =
  | { type: 'hydrate'; data: AppData }
  | { type: 'setFocusDate'; dateKey: string }
  | { type: 'addTask'; bucket: PlanBucket; title: string; priority: TaskPriority }
  | { type: 'toggleTask'; id: string }
  | { type: 'deleteTask'; id: string }
  | { type: 'saveReflection'; body: Omit<Reflection, 'createdAt'> }

function bumpStreak(profile: AppData['profile'], day: string): AppData['profile'] {
  const prev = profile.lastStreakDate
  if (prev === day) return profile
  const yesterday = addDays(day, -1)
  let streak = profile.streak
  if (!prev) streak = 1
  else if (prev === yesterday) streak += 1
  else streak = 1
  return { ...profile, streak, lastStreakDate: day }
}

function countCompletedEver(tasks: Task[]): number {
  return tasks.filter((t) => t.done).length
}

export function plannerReducer(state: AppData, action: PlannerAction): AppData {
  switch (action.type) {
    case 'hydrate':
      return action.data

    case 'setFocusDate':
      return { ...state, focusDate: action.dateKey }

    case 'addTask': {
      const { bucket, title, priority } = action
      const focus = state.focusDate
      let targetDate = focus
      if (bucket === 'tomorrow') targetDate = addDays(focus, 1)
      const task: Task = {
        id: crypto.randomUUID(),
        title: title.trim(),
        bucket,
        targetDate,
        priority,
        done: false,
        createdAt: Date.now(),
      }
      return { ...state, tasks: [task, ...state.tasks] }
    }

    case 'toggleTask': {
      const idx = state.tasks.findIndex((t) => t.id === action.id)
      if (idx === -1) return state
      const cur = state.tasks[idx]!
      const day = toDateKey(new Date())
      if (cur.done) {
        const nextTasks = state.tasks.map((t) =>
          t.id === cur.id ? { ...t, done: false, completedAt: undefined } : t,
        )
        const profile = {
          ...state.profile,
          xp: Math.max(0, state.profile.xp - xpForPriority(cur.priority)),
        }
        return { ...state, tasks: nextTasks, profile }
      }
      const nextTasks = state.tasks.map((t) =>
        t.id === cur.id ? { ...t, done: true, completedAt: Date.now() } : t,
      )
      let profile = bumpStreak(state.profile, day)
      const xpGain = xpForPriority(cur.priority)
      const coinsGain = 3 + (cur.priority === 'high' ? 4 : cur.priority === 'mid' ? 2 : 0)
      profile = {
        ...profile,
        xp: profile.xp + xpGain,
        coins: profile.coins + coinsGain,
      }
      const completedEver = countCompletedEver(nextTasks)
      profile = {
        ...profile,
        badges: computeBadges({ completedEver, streak: profile.streak, xp: profile.xp }, profile.badges),
      }
      return { ...state, tasks: nextTasks, profile }
    }

    case 'deleteTask':
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.id) }

    case 'saveReflection': {
      const existing = state.reflections.filter((r) => r.dateKey !== action.body.dateKey)
      const reflection: Reflection = {
        ...action.body,
        createdAt: Date.now(),
      }
      return { ...state, reflections: [reflection, ...existing] }
    }

    default:
      return state
  }
}
