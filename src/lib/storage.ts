import type { AppData } from '../types'
import { toDateKey } from './dates'

const KEY = 'quest-planner-v1'

const defaultData = (): AppData => ({
  tasks: [],
  reflections: [],
  profile: {
    xp: 0,
    coins: 0,
    streak: 0,
    lastStreakDate: null,
    badges: [],
  },
  focusDate: toDateKey(new Date()),
})

export function loadAppData(): AppData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultData()
    const parsed = JSON.parse(raw) as AppData
    if (!parsed.tasks) parsed.tasks = []
    if (!parsed.reflections) parsed.reflections = []
    if (!parsed.profile) parsed.profile = defaultData().profile
    if (!parsed.focusDate) parsed.focusDate = toDateKey(new Date())
    return parsed
  } catch {
    return defaultData()
  }
}

export function saveAppData(data: AppData): void {
  localStorage.setItem(KEY, JSON.stringify(data))
}
