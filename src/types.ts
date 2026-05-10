export type PlanBucket = 'today' | 'tomorrow' | 'week' | 'month'

export type TaskPriority = 'low' | 'mid' | 'high'

export interface Task {
  id: string
  title: string
  bucket: PlanBucket
  /** Calendar day this task belongs to (local YYYY-MM-DD) */
  targetDate: string
  priority: TaskPriority
  done: boolean
  completedAt?: number
  createdAt: number
}

export interface Reflection {
  dateKey: string
  summary: string
  tomorrowFocus: string
  mood: number
  createdAt: number
}

export interface Profile {
  xp: number
  coins: number
  streak: number
  lastStreakDate: string | null
  badges: string[]
}

export interface AppData {
  tasks: Task[]
  reflections: Reflection[]
  profile: Profile
  /** Last opened calendar focus */
  focusDate: string
}

export type ToastKind = 'success' | 'info'

export interface Toast {
  id: string
  message: string
  kind: ToastKind
}
