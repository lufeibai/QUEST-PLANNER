import { useId } from 'react'

/** 品牌标识：QUEST / PLANNER 分层字标 + 浮动图腾 */

function Mark({ className }: { className?: string }) {
  const gid = useId().replace(/:/g, '')
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id={gid} x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9b8fd9" />
          <stop offset="0.45" stopColor="#34d3c5" />
          <stop offset="1" stopColor="#f0c14b" />
        </linearGradient>
      </defs>
      <path
        d="M32 6 54 22v20L32 58 10 42V22L32 6Z"
        stroke={`url(#${gid})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
        className="animate-brand-glow"
      />
      <path d="M32 18v28M22 26l10 6 10-6M22 38l10 6 10-6" stroke="#1a1a1a" strokeWidth="1.4" strokeLinecap="round" opacity="0.35" />
      <circle cx="32" cy="32" r="3.2" fill="#1a1a1a" opacity="0.85" />
    </svg>
  )
}

export type BrandLogoVariant = 'hero' | 'sidebar' | 'compact'

interface Props {
  variant?: BrandLogoVariant
  className?: string
}

export function BrandLogo({ variant = 'hero', className = '' }: Props) {
  if (variant === 'sidebar') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <Mark className="h-11 w-11 shrink-0 animate-brand-float drop-shadow-sm" />
        <div className="min-w-0 leading-none">
          <span className="brand-gradient-text text-lg font-extrabold tracking-tight">QUEST</span>
          <p className="mt-1 font-bold tracking-[0.42em] text-[11px] text-[var(--color-ink)]">PLANNER</p>
          <div className="mt-2 h-0.5 w-full max-w-[7rem] rounded-full bg-gradient-to-r from-[var(--color-pastel-mint)] via-[var(--color-pastel-lavender)] to-[var(--color-pastel-peach)] animate-brand-bar" />
        </div>
      </div>
    )
  }

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <Mark className="h-8 w-8 shrink-0 animate-brand-float" />
        <div className="leading-tight">
          <span className="brand-gradient-text text-sm font-extrabold tracking-tight">QUEST</span>
          <span className="ml-1.5 text-[10px] font-bold tracking-[0.35em] text-[var(--color-ink)]">PLANNER</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`flex flex-col gap-4 sm:flex-row sm:items-center ${className}`}>
      <Mark className="h-16 w-16 shrink-0 animate-brand-float sm:h-[4.5rem] sm:w-[4.5rem]" />
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-[var(--color-muted)]">Daily quest OS</p>
        <div className="mt-2 flex flex-wrap items-end gap-3">
          <p className="brand-gradient-text text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">QUEST</p>
          <span className="mb-1 hidden rounded-full border border-black/[0.08] bg-[var(--color-sidebar)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted)] sm:inline-block">
            Lv.up life
          </span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <p className="text-xl font-bold tracking-[0.48em] text-[var(--color-ink)] sm:text-2xl">PLANNER</p>
          <span className="h-1 w-14 shrink-0 rounded-full bg-gradient-to-r from-[var(--color-pastel-mint)] via-[var(--color-pastel-lavender)] to-[var(--color-pastel-peach)] animate-brand-bar" />
        </div>
      </div>
    </div>
  )
}
