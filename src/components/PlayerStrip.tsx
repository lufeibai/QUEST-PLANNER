import { badgeMeta, xpIntoCurrentLevel } from '../lib/game'
import type { Profile } from '../types'
import { BrandLogo } from './BrandLogo'

interface Props {
  profile: Profile
}

export function PlayerStrip({ profile }: Props) {
  const { level, current, need } = xpIntoCurrentLevel(profile.xp)
  const pct = Math.min(100, Math.round((current / need) * 100))

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[var(--color-pastel-lavender)] p-4 shadow-sm ring-1 ring-black/[0.04] motion-safe:transition-transform motion-safe:hover:shadow-md">
        <div className="flex flex-wrap items-center gap-3">
          <BrandLogo variant="compact" className="min-w-0 flex-1" />
          <div className="rounded-full bg-[var(--color-ink)] px-3 py-1 text-xs font-bold text-white">
            Lv.{level}
          </div>
        </div>
        <p className="mt-3 text-[11px] text-[var(--color-muted)]">等级 {level} · 冒险者档案</p>
      </div>

      <div className="rounded-2xl bg-[var(--color-card-white)] p-4 shadow-sm ring-1 ring-black/[0.04]">
        <div className="flex items-center justify-between text-[11px] font-medium text-[var(--color-muted)]">
          <span>经验值</span>
          <span className="tabular-nums text-[var(--color-ink)]">
            {profile.xp} XP · {current}/{need}
          </span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--color-sidebar)]">
          <div
            className="h-full rounded-full bg-[var(--color-ink)] transition-[width] duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-[var(--color-pastel-peach)] p-3 shadow-sm ring-1 ring-black/[0.04]">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--color-muted)]">金币</p>
          <p className="mt-1 text-xl font-bold tabular-nums text-[var(--color-ink)]">{profile.coins}</p>
        </div>
        <div className="rounded-2xl bg-[var(--color-pastel-mint)] p-3 shadow-sm ring-1 ring-black/[0.04]">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--color-muted)]">连续天数</p>
          <p className="mt-1 text-xl font-bold tabular-nums text-[var(--color-ink)]">{profile.streak}</p>
        </div>
      </div>

      <div className="rounded-2xl bg-[var(--color-card-white)] p-4 shadow-sm ring-1 ring-black/[0.04]">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--color-muted)]">徽章陈列</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {profile.badges.length === 0 && (
            <span className="text-xs text-[var(--color-muted)]">完成任务解锁徽章…</span>
          )}
          {profile.badges.map((id) => {
            const m = badgeMeta(id)
            return (
              <span
                key={id}
                title={m?.desc}
                className="rounded-lg bg-[var(--color-pastel-pink)] px-2 py-1 text-[11px] font-medium text-[var(--color-ink)] ring-1 ring-black/[0.06]"
              >
                {m?.title ?? id}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}
