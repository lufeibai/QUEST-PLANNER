import { readSoundOn } from './soundPref'

let ctx: AudioContext | null = null

export function resumeAudio(): void {
  try {
    if (!ctx) ctx = new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
  } catch {
    /* ignore */
  }
}

function ac(): AudioContext | null {
  if (!readSoundOn()) return null
  resumeAudio()
  return ctx
}

function tone(
  freq: number,
  start: number,
  duration: number,
  vol: number,
  type: OscillatorType = 'sine',
): void {
  const c = ac()
  if (!c) return
  const t0 = c.currentTime + start
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t0)
  g.gain.setValueAtTime(0, t0)
  g.gain.linearRampToValueAtTime(vol, t0 + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0008, t0 + duration)
  o.connect(g)
  g.connect(c.destination)
  o.start(t0)
  o.stop(t0 + duration + 0.05)
}

/** 完成任务：明亮三和弦 */
export function playTaskComplete(): void {
  const c = ac()
  if (!c) return
  const notes = [523.25, 659.25, 783.99]
  notes.forEach((f, i) => tone(f, i * 0.055, 0.22, 0.085 - i * 0.015))
}

/** 撤销完成：低沉一点 */
export function playUndo(): void {
  tone(196, 0, 0.14, 0.06, 'triangle')
}

/** 轻触 UI */
export function playTap(): void {
  tone(740, 0, 0.045, 0.045, 'sine')
}

/** 切换 Tab / 选中日 */
export function playNavigate(): void {
  tone(588, 0, 0.05, 0.04, 'sine')
  tone(784, 0.06, 0.06, 0.035, 'sine')
}

/** 添加任务 */
export function playAdd(): void {
  tone(660, 0, 0.06, 0.05)
  tone(880, 0.07, 0.08, 0.04)
}

/** 删除 */
export function playDelete(): void {
  tone(330, 0, 0.09, 0.045, 'triangle')
}

/** 保存复盘 */
export function playSave(): void {
  tone(392, 0, 0.1, 0.055)
  tone(523.25, 0.08, 0.14, 0.06)
}

/** 徽章解锁（更长一点） */
export function playBadgeFanfare(): void {
  const c = ac()
  if (!c) return
  ;[523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.07, 0.18, 0.07 - i * 0.01))
}
