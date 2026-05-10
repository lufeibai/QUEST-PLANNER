import { useState } from 'react'
import type { PlanBucket, Task, TaskPriority } from '../types'
import { tasksForBucket } from '../lib/tasks'
import { PlanViz } from './PlanViz'

const BUCKET_LABEL: Record<PlanBucket, string> = {
  today: '今日计划',
  tomorrow: '明日计划',
  week: '周计划',
  month: '月计划',
}

const PRIORITY_LABEL: Record<TaskPriority, string> = {
  high: '高',
  mid: '中',
  low: '低',
}

function taskCardBg(index: number): string {
  const cycle = [
    'bg-[var(--color-pastel-pink)]/85',
    'bg-[var(--color-pastel-peach)]/85',
    'bg-[var(--color-pastel-lavender)]/85',
    'bg-[var(--color-pastel-mint)]/85',
  ]
  return cycle[index % cycle.length]!
}

interface Props {
  tasks: Task[]
  focusDate: string
  bucket: PlanBucket
  onAdd: (title: string, priority: TaskPriority) => void
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TaskBoard({ tasks, focusDate, bucket, onAdd, onToggle, onDelete }: Props) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<TaskPriority>('mid')
  const list = tasksForBucket(tasks, bucket, focusDate)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const t = title.trim()
    if (!t) return
    onAdd(t, priority)
    setTitle('')
  }

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)]">{BUCKET_LABEL[bucket]}</h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          焦点日 {focusDate} · {list.filter((x) => x.done).length}/{list.length} 已完成
        </p>
      </header>

      <PlanViz tasks={tasks} focusDate={focusDate} bucket={bucket} />

      <form
        onSubmit={submit}
        className="flex flex-col gap-4 rounded-3xl bg-[var(--color-sidebar)]/80 p-5 ring-1 ring-black/[0.05] motion-safe:transition-shadow motion-safe:focus-within:shadow-md motion-safe:focus-within:ring-black/10"
      >
        <label className="text-xs font-semibold text-[var(--color-muted)]">
          新增任务
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="例如：整理本周复盘提纲…"
            className="mt-2 w-full rounded-2xl border border-black/[0.06] bg-[var(--color-card-white)] px-4 py-3 text-sm font-medium text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-black/10"
          />
        </label>
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-xs font-semibold text-[var(--color-muted)]">优先级</span>
          {(['low', 'mid', 'high'] as TaskPriority[]).map((p) => (
            <label key={p} className="flex cursor-pointer items-center gap-2 text-sm font-medium text-[var(--color-ink)]">
              <input
                type="radio"
                name="priority"
                checked={priority === p}
                onChange={() => setPriority(p)}
                className="accent-[var(--color-ink)]"
              />
              {PRIORITY_LABEL[p]}
            </label>
          ))}
          <button
            type="submit"
            className="pressable ml-auto rounded-2xl bg-[var(--color-ink)] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-black/15 motion-safe:transition hover:bg-black motion-safe:hover:shadow-lg"
          >
            加入列表
          </button>
        </div>
      </form>

      <ul className="space-y-3">
        {list.length === 0 && (
          <li className="rounded-3xl border border-dashed border-black/[0.12] bg-[var(--color-card-white)] px-6 py-12 text-center text-sm font-medium text-[var(--color-muted)]">
            这里空空如也——从上方的表单添加第一条任务吧。
          </li>
        )}
        {list.map((task, index) => (
          <li
            key={task.id}
            className={`flex items-start gap-4 rounded-3xl px-4 py-4 shadow-sm ring-1 ring-black/[0.05] motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-md ${taskCardBg(index)}`}
          >
            <button
              type="button"
              onClick={() => onToggle(task.id)}
              aria-pressed={task.done}
              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold motion-safe:transition motion-safe:active:scale-90 ${
                task.done
                  ? 'border-[var(--color-ink)] bg-[var(--color-card-white)] text-[var(--color-ink)]'
                  : 'border-[var(--color-card-white)] bg-[var(--color-card-white)]/80 text-transparent hover:border-[var(--color-ink)]/40'
              }`}
            >
              ✓
            </button>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className={`text-base font-semibold ${task.done ? 'text-[var(--color-muted)] line-through' : 'text-[var(--color-ink)]'}`}>
                  {task.title}
                </p>
                <span className="rounded-full bg-[var(--color-card-white)]/90 px-2.5 py-0.5 text-[10px] font-bold text-[var(--color-ink)] shadow-sm ring-1 ring-black/[0.06]">
                  ★ {PRIORITY_LABEL[task.priority]}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--color-muted)]">目标日 {task.targetDate}</p>
            </div>
            <button
              type="button"
              onClick={() => onDelete(task.id)}
              className="shrink-0 rounded-xl px-3 py-1.5 text-[11px] font-semibold text-[var(--color-muted)] hover:bg-[var(--color-card-white)]/80 hover:text-[var(--color-danger)]"
            >
              删除
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
