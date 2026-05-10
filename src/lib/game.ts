import type { TaskPriority } from '../types'

export const ENCOURAGEMENTS = [
  '做得好！每一次勾选，都是在投资更好的自己。',
  '又搞定一项——你的行动力正在复利增长。',
  '完成即胜利，不必完美；继续保持节奏就很好。',
  '这份专注很珍贵，把它留给下一件事也同样帅气。',
  '今日的小胜利，会悄悄抬高你明天的起点。',
]

export const TIPS = [
  '试试「两分钟法则」：能在两分钟内开始的，立马动手。',
  '把大任务写成第一步动作，例如「打开文档写标题」。',
  '完成三件小事后，给自己一次 5 分钟的走动休息。',
  '周计划里留 20% 空白，给突发事项缓冲。',
  '睡前写下明日第一件事，醒来少一些犹豫。',
]

export function xpForPriority(p: TaskPriority): number {
  switch (p) {
    case 'high':
      return 28
    case 'mid':
      return 18
    default:
      return 12
  }
}

export function levelFromXp(xp: number): number {
  return Math.min(99, Math.floor(Math.sqrt(xp / 50)) + 1)
}

export function xpIntoCurrentLevel(xp: number): { level: number; current: number; need: number } {
  const level = levelFromXp(xp)
  const start = (level - 1) * (level - 1) * 50
  const end = level * level * 50
  const need = Math.max(1, end - start)
  const current = Math.min(need, Math.max(0, xp - start))
  return { level, current, need }
}

export function randomEncouragement(): string {
  return ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)]!
}

export function randomTip(): string {
  return TIPS[Math.floor(Math.random() * TIPS.length)]!
}

const BADGE_DEFS: { id: string; title: string; desc: string; test: (ctx: BadgeContext) => boolean }[] =
  [
    {
      id: 'first_clear',
      title: '启程',
      desc: '完成第一个任务',
      test: ({ completedEver }) => completedEver >= 1,
    },
    {
      id: 'ten_star',
      title: '积星',
      desc: '累计完成 10 个任务',
      test: ({ completedEver }) => completedEver >= 10,
    },
    {
      id: 'streak_3',
      title: '三连',
      desc: '连续 3 天有完成记录',
      test: ({ streak }) => streak >= 3,
    },
    {
      id: 'streak_7',
      title: '周韧',
      desc: '连续 7 天有完成记录',
      test: ({ streak }) => streak >= 7,
    },
    {
      id: 'xp_500',
      title: '成长型',
      desc: '累计获得 500 经验',
      test: ({ xp }) => xp >= 500,
    },
  ]

export interface BadgeContext {
  completedEver: number
  streak: number
  xp: number
}

export function computeBadges(ctx: BadgeContext, existing: string[]): string[] {
  const set = new Set(existing)
  for (const b of BADGE_DEFS) {
    if (b.test(ctx)) set.add(b.id)
  }
  return [...set]
}

export function badgeMeta(id: string): { title: string; desc: string } | undefined {
  return BADGE_DEFS.find((b) => b.id === id)
}
