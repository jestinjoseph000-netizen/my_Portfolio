import { useEffect, useRef } from 'react'

// Constellation mesh that reveals itself around the pointer.
export default function NeuralBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const cx = cv.getContext('2d')
    const D = Math.min(window.devicePixelRatio || 1, 2)
    const LINE = 'rgb(30,58,95)'   // dark steel blue (links)
    const DOT = 'rgb(15,23,42)'    // near-black navy (dots)
    const BLUE = 'rgb(29,78,216)'  // deep blue (a few tinted dust dots)
    const M = { x: -999, y: -999 }
    let lastMove = -1e9
    let W, H, R, LINK, N = [], U = [], raf, last = 0

    const init = () => {
      W = innerWidth
      H = innerHeight
      cv.width = W * D
      cv.height = H * D
      cx.setTransform(D, 0, 0, D, 0, 0)
      const small = W < 700
      R = small ? 170 : 250        // reveal radius around the pointer
      LINK = small ? 85 : 105      // max link length
      const nn = Math.min(small ? 110 : 260, Math.round((W * H) / (small ? 9000 : 8000)))
      N = []
      for (let i = 0; i < nn; i++) {
        N.push({
          hx: Math.random() * W, hy: Math.random() * H,
          ax: Math.random() * 6.283, ay: Math.random() * 6.283,
          sx: 0.0002 + Math.random() * 0.0004, sy: 0.0002 + Math.random() * 0.0004,
          rad: 20 + Math.random() * 40,
          ox: 0, oy: 0, x: 0, y: 0,
          a: 0,                    // reveal amount 0..1 (decays slowly = the trail)
          r: 1.4 + Math.random() * 1.4,
        })
      }
      const un = Math.round((W * H) / 5500)
      U = []
      for (let i = 0; i < un; i++) {
        U.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.12, vy: (Math.random() - 0.5) * 0.12,
          s: 0.9 + Math.random() * 1.1,
          ph: Math.random() * 6.283, sp: 0.0006 + Math.random() * 0.0014,
          a: 0.22 + Math.random() * 0.3,
          tint: Math.random() < 0.12,
        })
      }
    }

    const frame = (t) => {
      const dt = Math.min(t - last, 50)
      last = t
      cx.clearRect(0, 0, W, H)

      // pointer, or an autonomous probe when the pointer is idle / absent
      const live = t - lastMove < 2500
      const px = live ? M.x : W * (0.5 + 0.36 * Math.sin(t * 0.00021))
      const py = live ? M.y : H * (0.5 + 0.32 * Math.sin(t * 0.00029 + 1.3))
      const reach = live ? R : R * 0.85
      const decay = Math.pow(0.985, dt / 16.67)

      // dust
      for (const u of U) {
        u.x += u.vx
        u.y += u.vy
        if (u.x < 0) u.x = W
        else if (u.x > W) u.x = 0
        if (u.y < 0) u.y = H
        else if (u.y > H) u.y = 0
        const dx = px - u.x
        const dy = py - u.y
        const near = dx * dx + dy * dy < reach * reach ? 1 - Math.sqrt(dx * dx + dy * dy) / reach : 0
        cx.globalAlpha = Math.min(u.a * (0.65 + 0.35 * Math.sin(t * u.sp + u.ph)) * (1 + near * 1.6), 0.9)
        cx.fillStyle = u.tint ? BLUE : DOT
        cx.fillRect(u.x, u.y, u.s, u.s)
      }

      // mesh nodes: wander, ease toward the pointer a little, spring back, fade
      const act = []
      for (const p of N) {
        const bx = p.hx + Math.sin(t * p.sx + p.ax) * p.rad
        const by = p.hy + Math.cos(t * p.sy + p.ay) * p.rad
        const dx = px - bx
        const dy = py - by
        const d = Math.sqrt(dx * dx + dy * dy)
        const g = d < reach * 1.1 ? 1 - d / (reach * 1.1) : 0
        p.ox += (dx * 0.22 * g - p.ox) * 0.06
        p.oy += (dy * 0.22 * g - p.oy) * 0.06
        p.x = bx + p.ox
        p.y = by + p.oy
        p.a = Math.max(p.a * decay, Math.pow(g, 0.7))
        if (p.a > 0.03) act.push(p)
      }

      // links
      cx.strokeStyle = LINE
      cx.lineWidth = 1
      for (let i = 0; i < act.length; i++) {
        const a = act[i]
        for (let j = i + 1; j < act.length; j++) {
          const b = act[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < LINK * LINK) {
            cx.globalAlpha = Math.min(a.a, b.a) * (1 - Math.sqrt(d2) / LINK) * 0.75
            cx.beginPath()
            cx.moveTo(a.x, a.y)
            cx.lineTo(b.x, b.y)
            cx.stroke()
          }
        }
      }

      // vertex dots
      cx.fillStyle = DOT
      for (const p of act) {
        cx.globalAlpha = p.a * 0.9
        cx.beginPath()
        cx.arc(p.x, p.y, p.r * (0.8 + 0.5 * p.a), 0, 6.283)
        cx.fill()
      }

      cx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }

    const onMove = (e) => {
      M.x = e.clientX
      M.y = e.clientY
      lastMove = performance.now()
    }
    const onOut = (e) => {
      if (!e.relatedTarget) lastMove = -1e9
    }

    init()
    addEventListener('resize', init)
    addEventListener('pointermove', onMove)
    addEventListener('mouseout', onOut)
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', init)
      removeEventListener('pointermove', onMove)
      removeEventListener('mouseout', onOut)
    }
  }, [])

  return <canvas className="code" ref={ref} aria-hidden="true" />
}