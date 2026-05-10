import type { PlannerTab } from '../state/plannerReducer'
import { BrandLogo } from './BrandLogo'

const NAV: { id: PlannerTab; label: string }[] = [
  { id: 'today', label: '今日' },
  { id: 'tomorrow', label: '明日' },
  { id: 'week', label: '本周' },
  { id: 'month', label: '本月' },
  { id: 'review', label: '复盘' },
]

function Icon({ id, active }: { id: PlannerTab; active: boolean }) {
  const stroke = active ? '#ffffff' : '#1a1a1a'
  const common = { width: 20, height: 20, fill: 'none', stroke, strokeWidth: 1.6, strokeLinecap: 'round' as const }
  switch (id) {
    case 'today':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      )
    case 'tomorrow':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )
    case 'week':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <rect x="3" y="4" width="7" height="7" rx="1.5" />
          <rect x="14" y="4" width="7" height="7" rx="1.5" />
          <rect x="3" y="13" width="7" height="7" rx="1.5" />
          <rect x="14" y="13" width="7" height="7" rx="1.5" />
        </svg>
      )
    case 'month':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M3 10h18M8 2v4M16 2v4" />
        </svg>
      )
    case 'review':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      )
    default:
      return null
  }
}

interface Props {
  tab: PlannerTab
  onChange: (t: PlannerTab) => void
}

export function AppSidebar({ tab, onChange }: Props) {
  return (
    <aside className="flex w-full shrink-0 flex-col rounded-3xl bg-[var(--color-sidebar)] p-4 shadow-sm ring-1 ring-black/[0.04] xl:w-[220px]">
      <div className="px-1 pt-1">
        <BrandLogo variant="sidebar" />
      </div>

      <nav className="mt-8 flex flex-1 flex-row gap-2 overflow-x-auto pb-2 xl:mt-10 xl:flex-col xl:gap-1 xl:overflow-visible xl:pb-0">
        {NAV.map((item) => {
          const active = tab === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={`flex min-w-[48px] shrink-0 items-center gap-3 rounded-2xl px-3 py-3 text-left motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-out xl:min-w-0 active:scale-[0.97] ${
                active ? 'bg-[var(--color-ink)] text-white shadow-md shadow-black/10' : 'text-[var(--color-ink)] hover:bg-black/[0.04]'
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  active ? 'bg-white/15' : 'bg-[var(--color-card-white)] shadow-sm ring-1 ring-black/[0.06]'
                }`}
              >
                <Icon id={item.id} active={active} />
              </span>
              <span className="hidden text-sm font-semibold xl:inline">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="mt-6 hidden items-center gap-3 border-t border-black/[0.06] pt-4 xl:flex">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-card-white)] text-xs font-bold text-[var(--color-ink)] shadow-sm ring-1 ring-black/[0.06]">
          QP
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[var(--color-ink)]">Planner</p>
          <p className="text-[11px] text-[var(--color-muted)]">本地存档</p>
        </div>
      </div>
    </aside>
  )
}
