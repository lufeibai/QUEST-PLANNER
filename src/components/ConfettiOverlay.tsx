import { useEffect, useRef } from 'react'

const COLORS = ['#f8d7da', '#ffe5d4', '#e2ddfe', '#d1f2eb', '#1a1a1a', '#e8b931']

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  rot: number
  vr: number
  w: number
  h: number
  color: string
  life: number
}

interface Props {
  active: boolean
}

/** 全屏彩纸，庆祝时用；尊重 prefers-reduced-motion */
export function ConfettiOverlay({ active }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!active) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const canvas = ref.current
    if (!canvas) return
    const g = canvas.getContext('2d')
    if (!g) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const cx = canvas.width * 0.5
    const cy = canvas.height * 0.32
    const particles: Particle[] = Array.from({ length: 140 }, () => ({
      x: cx + (Math.random() - 0.5) * 80,
      y: cy + (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.85) * 16,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.35,
      w: 4 + Math.random() * 7,
      h: 3 + Math.random() * 5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
      life: 1,
    }))

    let raf = 0
    const step = () => {
      g.clearRect(0, 0, canvas.width, canvas.height)
      let alive = false
      for (const p of particles) {
        if (p.life <= 0) continue
        alive = true
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.18
        p.vx *= 0.995
        p.rot += p.vr
        p.life -= 0.007
        g.save()
        g.translate(p.x, p.y)
        g.rotate(p.rot)
        g.globalAlpha = Math.max(0, p.life)
        g.fillStyle = p.color
        g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        g.restore()
      }
      if (alive) raf = requestAnimationFrame(step)
    }
    step()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [active])

  if (!active) return null

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-[52]"
      aria-hidden
    />
  )
}
