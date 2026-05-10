import { useEffect } from 'react'
import { badgeMeta } from '../lib/game'
import { playBadgeFanfare, playTap, resumeAudio } from '../lib/sounds'
import { BrandLogo } from './BrandLogo'
import { ConfettiOverlay } from './ConfettiOverlay'

export interface CelebrationPayload {
  title: string
  xpGained: number
  coinsGained: number
  encouragement: string
  tip: string
  newBadges: string[]
}

interface Props {
  open: boolean
  payload: CelebrationPayload | null
  onClose: () => void
}

export function CelebrationModal({ open, payload, onClose }: Props) {
  useEffect(() => {
    if (!open || !payload) return
    resumeAudio()
    if (payload.newBadges.length > 0) {
      const t = window.setTimeout(() => playBadgeFanfare(), 180)
      return () => window.clearTimeout(t)
    }
    return undefined
  }, [open, payload])

  if (!open || !payload) return null

  const close = () => {
    resumeAudio()
    playTap()
    onClose()
  }

  return (
    <>
      <ConfettiOverlay active />
      <div
        className="animate-backdrop-in fixed inset-0 z-[58] bg-[var(--color-ink)]/30 backdrop-blur-[3px]"
        aria-hidden
      />
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="celebrate-title"
      >
        <div className="animate-modal-in relative w-full max-w-md rounded-[1.75rem] bg-[var(--color-bg-cream)] p-8 shadow-2xl shadow-black/25 ring-1 ring-black/[0.08] motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.75rem]">
            <div className="animate-shimmer absolute inset-0 opacity-40" />
          </div>
          <div className="relative">
            <BrandLogo variant="compact" className="opacity-90" />
            <p className="mt-4 text-xs font-semibold text-[var(--color-ink)]">任务完成 · 奖励回合</p>
            <h2 id="celebrate-title" className="mt-2 text-xl font-bold tracking-tight text-[var(--color-ink)]">
              {payload.title}
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="motion-safe:animate-badge-pop rounded-full bg-[var(--color-pastel-mint)] px-3 py-1.5 text-xs font-bold text-[var(--color-ink)] ring-1 ring-black/[0.06]">
                +{payload.xpGained} XP
              </span>
              <span
                style={{ animationDelay: '90ms' }}
                className="motion-safe:animate-badge-pop rounded-full bg-[var(--color-pastel-peach)] px-3 py-1.5 text-xs font-bold text-[var(--color-ink)] ring-1 ring-black/[0.06]"
              >
                +{payload.coinsGained} 金币
              </span>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[var(--color-muted)]">{payload.encouragement}</p>
            <div className="mt-5 rounded-2xl bg-[var(--color-card-white)] p-4 ring-1 ring-black/[0.06] motion-safe:transition-shadow motion-safe:hover:shadow-md">
              <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--color-muted)]">小建议</p>
              <p className="mt-2 text-sm font-medium text-[var(--color-ink)]">{payload.tip}</p>
            </div>
            {payload.newBadges.length > 0 && (
              <div className="mt-5 rounded-2xl bg-[var(--color-pastel-lavender)]/80 p-4 ring-1 ring-black/[0.05] motion-safe:animate-soft-pulse">
                <p className="text-xs font-bold text-[var(--color-ink)]">新徽章解锁</p>
                <ul className="mt-2 space-y-2">
                  {payload.newBadges.map((id) => {
                    const meta = badgeMeta(id)
                    return (
                      <li key={id} className="text-sm text-[var(--color-ink)]">
                        <span className="font-bold">{meta?.title ?? id}</span>
                        {meta?.desc ? <span className="text-[var(--color-muted)]"> — {meta.desc}</span> : null}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
            <button
              type="button"
              onClick={close}
              className="pressable mt-8 w-full rounded-2xl bg-[var(--color-ink)] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:bg-black motion-safe:hover:shadow-xl"
            >
              继续冲冲冲
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
