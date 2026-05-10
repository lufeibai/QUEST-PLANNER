import { completionRatioForDay } from '../lib/tasks'
import { monthGridCells, monthKey, parseDateKey, toDateKey } from '../lib/dates'
import type { Task } from '../types'

const WEEK_LABELS = ['一', '二', '三', '四', '五', '六', '日']

interface Props {
  tasks: Task[]
  focusDate: string
  onSelectDay: (dateKey: string) => void
  onPrevMonth: () => void
  onNextMonth: () => void
}

function intensityClass(done: number, total: number): string {
  if (total === 0) return 'bg-[var(--color-sidebar)]'
  const r = done / total
  if (r >= 1) return 'bg-[var(--color-pastel-mint)] ring-1 ring-black/[0.08]'
  if (r >= 0.66) return 'bg-[var(--color-pastel-lavender)]/90 ring-1 ring-black/[0.06]'
  if (r >= 0.33) return 'bg-[var(--color-pastel-peach)]/90 ring-1 ring-black/[0.05]'
  return 'bg-[var(--color-pastel-pink)]/70 ring-1 ring-black/[0.04]'
}

export function CalendarPanel({ tasks, focusDate, onSelectDay, onPrevMonth, onNextMonth }: Props) {
  const todayKey = toDateKey(new Date())
  const label = `${parseDateKey(focusDate).getFullYear()} 年 ${parseDateKey(focusDate).getMonth() + 1} 月`
  const cells = monthGridCells(focusDate)

  return (
    <section className="rounded-3xl bg-[var(--color-card-white)] p-5 shadow-sm ring-1 ring-black/[0.05]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold tracking-tight text-[var(--color-ink)]">计划日历</h2>
          <p className="mt-0.5 text-xs text-[var(--color-muted)]">Pastel 深浅表示完成度 · 点击切换焦点日</p>
        </div>
        <div className="flex items-center gap-1 rounded-2xl bg-[var(--color-sidebar)] p-1 ring-1 ring-black/[0.04]">
          <button
            type="button"
            onClick={onPrevMonth}
            className="pressable rounded-xl px-3 py-1.5 text-sm font-medium text-[var(--color-ink)] motion-safe:transition-colors hover:bg-[var(--color-card-white)]"
            aria-label="上个月"
          >
            ‹
          </button>
          <span className="min-w-[8.5rem] text-center text-sm font-semibold text-[var(--color-ink)]">{label}</span>
          <button
            type="button"
            onClick={onNextMonth}
            className="pressable rounded-xl px-3 py-1.5 text-sm font-medium text-[var(--color-ink)] motion-safe:transition-colors hover:bg-[var(--color-card-white)]"
            aria-label="下个月"
          >
            ›
          </button>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[var(--color-muted)]">
        {WEEK_LABELS.map((w) => (
          <div key={w}>{w}</div>
        ))}
      </div>
      <div className="mt-1.5 grid grid-cols-7 gap-1.5">
        {cells.map((cell, i) => {
          if (!cell.key) {
            return <div key={`empty-${i}`} className="aspect-square rounded-xl bg-transparent" />
          }
          const { total, done } = completionRatioForDay(tasks, cell.key)
          const selected = cell.key === focusDate
          const isToday = cell.key === todayKey
          return (
            <button
              key={cell.key}
              type="button"
              onClick={() => onSelectDay(cell.key!)}
              title={`${cell.key} · ${done}/${total} 完成`}
              className={`relative aspect-square rounded-xl text-xs font-semibold motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:z-[1] motion-safe:hover:scale-[1.06] motion-safe:active:scale-[0.94] hover:brightness-[1.02] ${intensityClass(done, total)} ${
                selected ? 'ring-2 ring-[var(--color-ink)] ring-offset-2 ring-offset-[var(--color-card-white)]' : ''
              } ${isToday && !selected ? 'ring-2 ring-black/[0.12]' : ''}`}
            >
              <span className={`relative z-10 ${total === 0 ? 'text-[var(--color-muted)]' : 'text-[var(--color-ink)]'}`}>
                {Number(cell.key.slice(-2))}
              </span>
              {total > 0 && (
                <span className="absolute bottom-1.5 left-1/2 z-10 h-0.5 w-7 -translate-x-1/2 rounded-full bg-black/10">
                  <span
                    className="block h-full rounded-full bg-[var(--color-ink)]/85"
                    style={{ width: `${Math.round((done / total) * 100)}%` }}
                  />
                </span>
              )}
            </button>
          )
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3 text-[11px] text-[var(--color-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-md bg-[var(--color-sidebar)] ring-1 ring-black/[0.05]" /> 无任务
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-md bg-[var(--color-pastel-pink)]/70" /> 进行中
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-md bg-[var(--color-pastel-mint)]" /> 全日清
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-md ring-2 ring-[var(--color-ink)]" /> 焦点日
        </span>
      </div>
      <p className="mt-2 text-[11px] text-[var(--color-muted)]/90">当前月份 · {monthKey(focusDate)}</p>
    </section>
  )
}
