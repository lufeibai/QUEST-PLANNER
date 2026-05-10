import { useMemo } from 'react'
import type { Task } from '../types'
import { tasksApplyingToDay } from '../lib/tasks'
import { toDateKey } from '../lib/dates'

/** Last 7 days stacked bars: segments = done tasks by priority (reference-style). */
export function WeeklyActivityChart({ tasks }: { tasks: Task[] }) {
  const rows = useMemo(() => {
    const keys: string[] = []
    const today = new Date()
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      keys.push(toDateKey(d))
    }
    return keys.map((dateKey) => {
      const list = tasksApplyingToDay(tasks, dateKey).filter((t) => t.done)
      const hi = list.filter((t) => t.priority === 'high').length
      const mid = list.filter((t) => t.priority === 'mid').length
      const low = list.filter((t) => t.priority === 'low').length
      const sum = hi + mid + low
      const label = dateKey.slice(5).replace('-', '/')
      return { dateKey, label, hi, mid, low, sum }
    })
  }, [tasks])

  return (
    <section className="rounded-2xl bg-[var(--color-card-white)] p-4 shadow-sm ring-1 ring-black/[0.04]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-muted)]">近 7 日节奏</p>
          <p className="mt-1 text-sm font-semibold text-[var(--color-ink)]">完成情况</p>
        </div>
        <span className="rounded-full bg-[var(--color-pastel-mint)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-ink)]">
          做得不错
        </span>
      </div>
      <div className="mt-4 space-y-2.5">
        {rows.map((r) => (
          <div key={r.dateKey} className="flex items-center gap-3">
            <span className="w-10 shrink-0 text-[11px] text-[var(--color-muted)]">{r.label}</span>
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-[var(--color-sidebar)]">
              {r.sum === 0 ? (
                <div className="h-full w-[8%] rounded-full bg-[var(--color-surface-3)]/80" />
              ) : (
                <div className="flex h-full w-full">
                  <div
                    className="h-full bg-[var(--color-pastel-peach)] transition-all"
                    style={{ width: `${(r.hi / r.sum) * 100}%` }}
                    title={`高 ${r.hi}`}
                  />
                  <div
                    className="h-full bg-[var(--color-pastel-lavender)] transition-all"
                    style={{ width: `${(r.mid / r.sum) * 100}%` }}
                    title={`中 ${r.mid}`}
                  />
                  <div
                    className="h-full bg-[var(--color-pastel-mint)] transition-all"
                    style={{ width: `${(r.low / r.sum) * 100}%` }}
                    title={`低 ${r.low}`}
                  />
                </div>
              )}
            </div>
            <span className="w-6 shrink-0 text-right text-[11px] tabular-nums text-[var(--color-muted)]">{r.sum}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-[10px] text-[var(--color-muted)]">
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-3 rounded-sm bg-[var(--color-pastel-peach)]" /> 高
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-3 rounded-sm bg-[var(--color-pastel-lavender)]" /> 中
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-3 rounded-sm bg-[var(--color-pastel-mint)]" /> 低
        </span>
      </div>
    </section>
  )
}
