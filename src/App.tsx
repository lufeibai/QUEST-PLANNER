import { useCallback, useEffect, useMemo, useState } from 'react'
import type { AppData, PlanBucket } from './types'
import { loadAppData, saveAppData } from './lib/storage'
import { plannerReducer, type PlannerTab } from './state/plannerReducer'
import { parseDateKey, shiftMonth, toDateKey } from './lib/dates'
import { randomEncouragement, randomTip, xpForPriority } from './lib/game'
import {
  playAdd,
  playDelete,
  playNavigate,
  playSave,
  playTap,
  playTaskComplete,
  playUndo,
  resumeAudio,
} from './lib/sounds'
import { AppSidebar } from './components/AppSidebar'
import { BrandLogo } from './components/BrandLogo'
import { CalendarPanel } from './components/CalendarPanel'
import { TaskBoard } from './components/TaskBoard'
import { ReviewPanel } from './components/ReviewPanel'
import { PlayerStrip } from './components/PlayerStrip'
import { SoundToggle } from './components/SoundToggle'
import { WeeklyActivityChart } from './components/WeeklyActivityChart'
import { CelebrationModal, type CelebrationPayload } from './components/CelebrationModal'

function usePlannerState() {
  const [state, setState] = useState<AppData>(() => loadAppData())

  useEffect(() => {
    saveAppData(state)
  }, [state])

  const dispatch = useCallback((action: Parameters<typeof plannerReducer>[1]) => {
    setState((prev) => plannerReducer(prev, action))
  }, [])

  return { state, dispatch, setState }
}

export default function App() {
  const { state, dispatch, setState } = usePlannerState()
  const [tab, setTab] = useState<PlannerTab>('today')
  const [celebration, setCelebration] = useState<CelebrationPayload | null>(null)

  const focusDate = state.focusDate

  const setTabNav = useCallback((t: PlannerTab) => {
    resumeAudio()
    playNavigate()
    setTab(t)
  }, [])

  const shiftMonthNav = useCallback(
    (delta: number) => {
      resumeAudio()
      playTap()
      const nk = shiftMonth(focusDate, delta)
      dispatch({ type: 'setFocusDate', dateKey: nk })
    },
    [dispatch, focusDate],
  )

  const goToday = useCallback(() => {
    resumeAudio()
    playNavigate()
    dispatch({ type: 'setFocusDate', dateKey: toDateKey(new Date()) })
  }, [dispatch])

  const toggleTask = useCallback(
    (id: string) => {
      setState((prev) => {
        const task = prev.tasks.find((t) => t.id === id)
        if (!task) return prev
        const wasDone = task.done
        const next = plannerReducer(prev, { type: 'toggleTask', id })
        if (!wasDone) {
          resumeAudio()
          playTaskComplete()
          const prevBadges = prev.profile.badges
          const newBadges = next.profile.badges.filter((b) => !prevBadges.includes(b))
          queueMicrotask(() =>
            setCelebration({
              title: task.title,
              xpGained: xpForPriority(task.priority),
              coinsGained: 3 + (task.priority === 'high' ? 4 : task.priority === 'mid' ? 2 : 0),
              encouragement: randomEncouragement(),
              tip: randomTip(),
              newBadges,
            }),
          )
        } else {
          resumeAudio()
          playUndo()
          queueMicrotask(() => setCelebration(null))
        }
        return next
      })
    },
    [setState],
  )

  const subtitle = useMemo(() => {
    const d = parseDateKey(focusDate)
    const week = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][d.getDay()]
    return `${focusDate} · ${week}`
  }, [focusDate])

  const tabTitle =
    tab === 'review'
      ? '复盘'
      : tab === 'today'
        ? '今日'
        : tab === 'tomorrow'
          ? '明日'
          : tab === 'week'
            ? '本周'
            : '本月'

  return (
    <div className="min-h-screen bg-[var(--color-bg-cream)] px-3 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-4 xl:flex-row xl:items-start">
        <AppSidebar tab={tab} onChange={setTabNav} />

        <main className="flex min-h-0 min-w-0 flex-1 flex-col gap-6 rounded-[2rem] bg-[var(--color-card-white)]/70 p-6 shadow-sm ring-1 ring-black/[0.05] motion-safe:transition-shadow motion-safe:hover:shadow-md sm:p-8">
          <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <BrandLogo variant="hero" />
              <p className="mt-5 text-sm leading-relaxed text-[var(--color-muted)]">
                日历安放节奏，Pastel 标记进度；完成时有鼓励、音效与小庆祝；复盘把经验变成下一局的攻略。
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="motion-safe:transition-transform motion-safe:hover:scale-[1.02] rounded-full bg-[var(--color-ink)] px-4 py-2 text-xs font-bold text-white shadow-sm">
                  {tabTitle}
                </span>
                <span className="rounded-full bg-[var(--color-sidebar)] px-4 py-2 text-xs font-semibold text-[var(--color-muted)] ring-1 ring-black/[0.06]">
                  {subtitle}
                </span>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <SoundToggle />
              <button
                type="button"
                onClick={goToday}
                className="pressable rounded-full bg-[var(--color-sidebar)] px-5 py-2.5 text-xs font-bold text-[var(--color-ink)] ring-1 ring-black/[0.06] motion-safe:transition-colors hover:bg-[var(--color-pastel-mint)]"
              >
                回到今天
              </button>
            </div>
          </header>

          <CalendarPanel
            tasks={state.tasks}
            focusDate={focusDate}
            onSelectDay={(dk) => {
              resumeAudio()
              playTap()
              dispatch({ type: 'setFocusDate', dateKey: dk })
            }}
            onPrevMonth={() => shiftMonthNav(-1)}
            onNextMonth={() => shiftMonthNav(1)}
          />

          <section className="rounded-[2rem] bg-[var(--color-bg-cream)]/90 p-6 ring-1 ring-black/[0.04] motion-safe:transition-[box-shadow] motion-safe:hover:shadow-sm sm:p-8">
            {tab === 'review' ? (
              <ReviewPanel
                focusDate={focusDate}
                tasks={state.tasks}
                reflections={state.reflections}
                onSave={(body) => {
                  resumeAudio()
                  playSave()
                  dispatch({ type: 'saveReflection', body })
                }}
              />
            ) : (
              <TaskBoard
                tasks={state.tasks}
                focusDate={focusDate}
                bucket={tab as PlanBucket}
                onAdd={(title, priority) => {
                  resumeAudio()
                  playAdd()
                  dispatch({ type: 'addTask', bucket: tab as PlanBucket, title, priority })
                }}
                onToggle={toggleTask}
                onDelete={(id) => {
                  resumeAudio()
                  playDelete()
                  dispatch({ type: 'deleteTask', id })
                }}
              />
            )}
          </section>

          <footer className="pb-2 text-center text-[11px] text-[var(--color-muted)]">
            数据保存在本机浏览器 · 清空站点数据会重置进度 · 音效可随时关闭
          </footer>
        </main>

        <aside className="flex w-full shrink-0 flex-col gap-4 xl:w-[300px]">
          <PlayerStrip profile={state.profile} />
          <WeeklyActivityChart tasks={state.tasks} />
        </aside>
      </div>

      <CelebrationModal open={celebration !== null} payload={celebration} onClose={() => setCelebration(null)} />
    </div>
  )
}
