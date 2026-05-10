import { useCallback, useState } from 'react'
import { readSoundOn, writeSoundOn } from '../lib/soundPref'
import { playTap, resumeAudio } from '../lib/sounds'

export function SoundToggle() {
  const [on, setOn] = useState(readSoundOn)

  const toggle = useCallback(() => {
    resumeAudio()
    const next = !on
    setOn(next)
    writeSoundOn(next)
    if (next) playTap()
  }, [on])

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      title={on ? '关闭音效' : '开启音效'}
      className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-sidebar)] px-3 py-2 text-[11px] font-bold text-[var(--color-ink)] ring-1 ring-black/[0.06] transition hover:bg-[var(--color-pastel-mint)]/80 active:scale-[0.97] motion-safe:transition-transform"
    >
      <span
        className={`relative flex h-6 w-10 items-center rounded-full p-0.5 transition-colors ${
          on ? 'bg-[var(--color-ink)]' : 'bg-[var(--color-muted)]/25'
        }`}
      >
        <span
          className={`block h-5 w-5 rounded-full bg-white shadow-sm transition-transform motion-safe:duration-300 ${
            on ? 'translate-x-4' : 'translate-x-0'
          }`}
        />
      </span>
      <span className="hidden sm:inline">{on ? '音效开' : '音效关'}</span>
    </button>
  )
}
