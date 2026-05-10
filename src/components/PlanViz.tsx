import { tasksForBucket } from '../lib/tasks'
import type { PlanBucket, Task } from '../types'

interface Props {
  tasks: Task[]
  focusDate: string
  bucket: PlanBucket
}

const PASTEL = {
  mint: '#d1f2eb',
  lavender: '#e2ddfe',
  peach: '#ffe5d4',
  track: '#f5f1eb',
}

export function PlanViz({ tasks, focusDate, bucket }: Props) {
  const list = tasksForBucket(tasks, bucket, focusDate)
  const total = list.length
  const done = list.filter((t) => t.done).length
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)
  const angle = (pct / 100) * 360

  const high = list.filter((t) => t.priority === 'high').length
  const mid = list.filter((t) => t.priority === 'mid').length
  const low = list.filter((t) => t.priority === 'low').length

  return (
    <div className="grid gap-5 lg:grid-cols-[150px_1fr]">
      <div
        className="relative mx-auto flex h-[7.25rem] w-[7.25rem] items-center justify-center rounded-full shadow-inner ring-1 ring-black/[0.06]"
        style={{
          background: `conic-gradient(${PASTEL.mint} ${angle}deg, ${PASTEL.track} 0)`,
        }}
        aria-label={`完成度 ${pct}%`}
      >
        <div className="flex h-[5.75rem] w-[5.75rem] flex-col items-center justify-center rounded-full bg-[var(--color-card-white)] text-center shadow-sm ring-1 ring-black/[0.05]">
          <span className="text-xl font-bold text-[var(--color-ink)]">{pct}%</span>
          <span className="text-[10px] font-medium text-[var(--color-muted)]">
            {done}/{total} 完成
          </span>
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-muted)]">优先级分布</p>
          <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-[var(--color-sidebar)] ring-1 ring-black/[0.04]">
            {total === 0 ? (
              <div className="h-full w-full bg-[var(--color-surface-3)]/60" />
            ) : (
              <>
                <div className="h-full bg-[var(--color-pastel-peach)]" style={{ width: `${(high / total) * 100}%` }} />
                <div className="h-full bg-[var(--color-pastel-lavender)]" style={{ width: `${(mid / total) * 100}%` }} />
                <div className="h-full bg-[var(--color-pastel-mint)]" style={{ width: `${(low / total) * 100}%` }} />
              </>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-4 text-[11px] font-medium text-[var(--color-muted)]">
            <span className="text-[var(--color-ink)]">高 {high}</span>
            <span>中 {mid}</span>
            <span>低 {low}</span>
          </div>
        </div>
        <div className="rounded-2xl bg-[var(--color-pastel-lavender)]/50 p-4 ring-1 ring-black/[0.04]">
          <p className="text-sm leading-relaxed text-[var(--color-ink)]">
            {total === 0
              ? '还没有任务——写下第一条，进度环就会填满 Pastel 色彩。'
              : pct === 100
                ? '本节全部清空！给自己一个甜甜的小奖励吧。'
                : '保持节奏：先完成一件小事热热身，惯性会带你走完剩下的路。'}
          </p>
        </div>
      </div>
    </div>
  )
}
