import { useMemo, useState } from 'react'
import type { Reflection, Task } from '../types'
import { completionRatioForDay } from '../lib/tasks'
import { addDays, isoWeekKey, toDateKey } from '../lib/dates'

interface Props {
  focusDate: string
  tasks: Task[]
  reflections: Reflection[]
  onSave: (body: Omit<Reflection, 'createdAt'>) => void
}

export function ReviewPanel({ focusDate, tasks, reflections, onSave }: Props) {
  const stats = useMemo(() => {
    const { total, done } = completionRatioForDay(tasks, focusDate)
    const weekKey = isoWeekKey(focusDate)
    const weekTasks = tasks.filter((t) => t.bucket === 'week' && isoWeekKey(t.targetDate) === weekKey)
    const monthTasks = tasks.filter((t) => t.bucket === 'month' && t.targetDate.startsWith(focusDate.slice(0, 7)))
    return {
      total,
      done,
      weekOpen: weekTasks.filter((t) => !t.done).length,
      monthOpen: monthTasks.filter((t) => !t.done).length,
    }
  }, [tasks, focusDate])

  const recent = useMemo(
    () => [...reflections].sort((a, b) => b.createdAt - a.createdAt).slice(0, 8),
    [reflections],
  )

  const initial = reflections.find((r) => r.dateKey === focusDate)

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)]">复盘 · {focusDate}</h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">写下感知与明日焦点，计划会像课程表一样清晰。</p>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="当日覆盖任务" value={`${stats.done}/${stats.total}`} tint="pink" hint="含日 / 周 / 月交叉" />
        <StatCard label="本周周计划未完成" value={`${stats.weekOpen}`} tint="peach" hint="仍挂在周视图里" />
        <StatCard label="本月月计划未完成" value={`${stats.monthOpen}`} tint="lavender" hint="仍挂在月视图里" />
      </div>

      <ReflectionEditor key={focusDate} focusDate={focusDate} initial={initial} onSave={onSave} />

      <div>
        <h3 className="text-sm font-bold text-[var(--color-ink)]">最近复盘</h3>
        <ul className="mt-3 space-y-2">
          {recent.length === 0 && <li className="text-sm text-[var(--color-muted)]">暂无记录</li>}
          {recent.map((r) => (
            <li
              key={`${r.dateKey}-${r.createdAt}`}
              className="rounded-2xl bg-[var(--color-sidebar)] px-4 py-3 ring-1 ring-black/[0.05]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--color-ink)]">{r.dateKey}</span>
                <span className="rounded-full bg-[var(--color-card-white)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-muted)] ring-1 ring-black/[0.06]">
                  心情 {r.mood}/5
                </span>
              </div>
              {r.summary && <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)] line-clamp-2">{r.summary}</p>}
              {r.tomorrowFocus && (
                <p className="mt-1 text-[11px] font-medium text-[var(--color-ink)]">明日：{r.tomorrowFocus}</p>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl bg-[var(--color-pastel-mint)]/60 p-5 text-xs leading-relaxed text-[var(--color-ink)] ring-1 ring-black/[0.05]">
        <p>
          今日真实日期：<span className="font-semibold">{toDateKey(new Date())}</span> · 明日：
          <span className="font-semibold">{addDays(toDateKey(new Date()), 1)}</span>
        </p>
        <p className="mt-2 text-[var(--color-muted)]">小贴士：复盘不等于检讨，写成「下次可复制的一步」最有用。</p>
      </div>
    </div>
  )
}

function ReflectionEditor({
  focusDate,
  initial,
  onSave,
}: {
  focusDate: string
  initial: Reflection | undefined
  onSave: (body: Omit<Reflection, 'createdAt'>) => void
}) {
  const [summary, setSummary] = useState(initial?.summary ?? '')
  const [tomorrowFocus, setTomorrowFocus] = useState(initial?.tomorrowFocus ?? '')
  const [mood, setMood] = useState(initial?.mood ?? 4)

  const save = () => {
    onSave({
      dateKey: focusDate,
      summary: summary.trim(),
      tomorrowFocus: tomorrowFocus.trim(),
      mood,
    })
  }

  return (
    <div className="rounded-3xl bg-[var(--color-card-white)] p-5 shadow-sm ring-1 ring-black/[0.05]">
      <label className="text-xs font-semibold text-[var(--color-muted)]">
        今日复盘（事实 + 感受）
        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          rows={4}
          className="mt-2 w-full resize-y rounded-2xl border border-black/[0.08] bg-[var(--color-bg-cream)] px-4 py-3 text-sm font-medium text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-black/10"
          placeholder="完成了什么？哪里卡住？哪个瞬间心情不错？"
        />
      </label>
      <label className="mt-4 block text-xs font-semibold text-[var(--color-muted)]">
        明日最想推进的一件事
        <input
          value={tomorrowFocus}
          onChange={(e) => setTomorrowFocus(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-black/[0.08] bg-[var(--color-bg-cream)] px-4 py-3 text-sm font-medium text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-black/10"
          placeholder="一句话就够"
        />
      </label>
      <div className="mt-4">
        <p className="text-xs font-semibold text-[var(--color-muted)]">心情 · {mood}/5</p>
        <input
          type="range"
          min={1}
          max={5}
          value={mood}
          onChange={(e) => setMood(Number(e.target.value))}
          className="mt-2 w-full accent-[var(--color-ink)]"
        />
      </div>
      <button
        type="button"
        onClick={save}
        className="pressable mt-5 rounded-2xl bg-[var(--color-ink)] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-black/15 hover:bg-black motion-safe:hover:shadow-lg"
      >
        保存复盘
      </button>
    </div>
  )
}

function StatCard({
  label,
  value,
  hint,
  tint,
}: {
  label: string
  value: string
  hint: string
  tint: 'pink' | 'peach' | 'lavender'
}) {
  const bg =
    tint === 'pink'
      ? 'bg-[var(--color-pastel-pink)]/90'
      : tint === 'peach'
        ? 'bg-[var(--color-pastel-peach)]/90'
        : 'bg-[var(--color-pastel-lavender)]/90'
  return (
    <div className={`rounded-3xl px-4 py-4 shadow-sm ring-1 ring-black/[0.05] ${bg}`}>
      <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--color-muted)]">{label}</p>
      <p className="mt-2 text-2xl font-bold tabular-nums text-[var(--color-ink)]">{value}</p>
      <p className="mt-1 text-[11px] text-[var(--color-muted)]">{hint}</p>
    </div>
  )
}
