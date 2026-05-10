/** Local calendar YYYY-MM-DD */
export function toDateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function parseDateKey(key: string): Date {
  const [y, mo, da] = key.split('-').map(Number)
  return new Date(y, mo - 1, da)
}

export function addDays(key: string, delta: number): string {
  const d = parseDateKey(key)
  d.setDate(d.getDate() + delta)
  return toDateKey(d)
}

/** ISO week key e.g. 2026-W19 */
export function isoWeekKey(dateKey: string): string {
  const date = parseDateKey(dateKey)
  const target = new Date(date.valueOf())
  const dayNr = (date.getDay() + 6) % 7
  target.setDate(target.getDate() - dayNr + 3)
  const jan4 = new Date(target.getFullYear(), 0, 4)
  const diff =
    (target.getTime() - jan4.getTime()) / 86400000 -
    3 +
    ((jan4.getDay() + 6) % 7)
  const week = 1 + Math.round(diff / 7)
  const year = target.getFullYear()
  return `${year}-W${String(week).padStart(2, '0')}`
}

export function monthKey(dateKey: string): string {
  return dateKey.slice(0, 7)
}

export function startOfMonth(dateKey: string): string {
  return `${monthKey(dateKey)}-01`
}

export function daysInMonth(dateKey: string): number {
  const [y, m] = monthKey(dateKey).split('-').map(Number)
  return new Date(y, m, 0).getDate()
}

/** Monday-based week day index 0..6 */
export function weekdayIndex(d: Date): number {
  return (d.getDay() + 6) % 7
}

export function monthGridCells(anchorMonthFirst: string): { key: string | null; inMonth: boolean }[] {
  const first = parseDateKey(`${monthKey(anchorMonthFirst)}-01`)
  const pad = weekdayIndex(first)
  const totalDays = daysInMonth(anchorMonthFirst)
  const cells: { key: string | null; inMonth: boolean }[] = []
  for (let i = 0; i < pad; i++) cells.push({ key: null, inMonth: false })
  for (let d = 1; d <= totalDays; d++) {
    const key = `${monthKey(anchorMonthFirst)}-${String(d).padStart(2, '0')}`
    cells.push({ key, inMonth: true })
  }
  while (cells.length % 7 !== 0) cells.push({ key: null, inMonth: false })
  return cells
}

export function isSameMonth(a: string, b: string): boolean {
  return monthKey(a) === monthKey(b)
}

/** Move calendar focus to the same day-of-month in another month (clamped). */
export function shiftMonth(dateKey: string, delta: number): string {
  const d = parseDateKey(dateKey)
  const day = d.getDate()
  d.setMonth(d.getMonth() + delta)
  if (d.getDate() !== day) {
    d.setDate(0)
  }
  return toDateKey(d)
}
