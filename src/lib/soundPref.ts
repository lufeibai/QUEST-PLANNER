const KEY = 'qp-sound-on'

export function readSoundOn(): boolean {
  try {
    const v = localStorage.getItem(KEY)
    if (v === null) return true
    return v === '1'
  } catch {
    return true
  }
}

export function writeSoundOn(on: boolean): void {
  try {
    localStorage.setItem(KEY, on ? '1' : '0')
  } catch {
    /* ignore */
  }
}
