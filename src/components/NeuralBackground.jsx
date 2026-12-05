import { useEffect, useRef } from 'react'

// Glowing, well-connected neural mesh (dark ink on white).
//  • the whole page carries a faint web of linked, softly glowing nodes
//  • around the pointer the web lights up: links get a glow underlay, nodes
//    swell and ease toward the pointer, then relax and fade out as a trail
//  • signals (glowing pulses) travel along the lit links and make the node
//    they reach flash, like neurons firing
//  • with no pointer (or on touch) an invisible probe wanders the page
export default function NeuralBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const cv = ref.current
    const cx = cv.getContext('2d')
    const D = Math.min(window.devicePixelRatio || 1, 2)
    const INK = '#0b1b3a' // node cores
    const LINE = '#1e3a8a' // crisp links (deep navy)
    const GLOW = '#3b6cf5' // glow underlay for lit links
    const RGB = ['37,99,235', '79,70,229', '14,165,233'] // blue, indigo, sky halos
    const M = { x: -999, y: -999 }
    const NB = 8
    const Bk = Array.from({ length: NB }, () => [])
    let lastMove = -1e9
    let W, H, R, LINK, N = [], U = [], S = [], raf, last = 0

    // soft radial glow sprites (drawn once, reused for every halo)
    const sprites = RGB.map((rgb) => {
      const s = document.createElement('canvas')
      s.width = s.height = 64
      const g = s.getContext('2d')
      const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32)
      gr.addColorStop(0, `rgba(${rgb},.95)`)
      gr.addColorStop(0.25, `rgba(${rgb},.45)`)
      gr.addColorStop(0.6, `rgba(${rgb},.12)`)
      gr.addColorStop(1, `rgba(${rgb},0)`)
      g.fillStyle = gr
      g.fillRect(0, 0, 64, 64)
      return s
    })
    const halo = (c, x, y, size, a) => {
      cx.globalAlpha = Math.min(a, 1)
      cx.drawImage(sprites[c], x - size / 2, y - size / 2, size, size)
    }

    const init = () => {
      W = innerWidth
      H = innerHeight
      cv.width = W * D
      cv.height = H * D
      cx.setTransform(D, 0, 0, D, 0, 0)
      const small = W < 700
      R = small ? 190 : 280 // reveal radius around the pointer
      LINK = small ? 100 : 135 // max link length
      const nn = Math.min(small ? 120 : 300, Math.round((W * H) / (small ? 8500 : 7000)))
      N = []
      for (let i = 0; i < nn; i++) {
        N.push({
          hx: Math.random() * W,
          hy: Math.random() * H,
          ax: Math.random() * 6.283,
          ay: Math.random() * 6.283,
          sx: 0.0002 + Math.random() * 0.0004,
          sy: 0.0002 + Math.random() * 0.0004,
          rad: 18 + Math.random() * 36,
          ox: 0, oy: 0, x: 0, y: 0,
          a: 0, // lit amount (the trail decays from here)
          v: 0.16, // visible amount = max(a, base)
          fl: 0, // flash 0..1
          br: 0, // breathing 0..1
          sp: 0.7 + Math.random() * 0.9,
          ph: Math.random() * 6.283,
          r: 1.3 + Math.random() * 1.3,
          c: i % 5 === 0 ? 1 : i % 5 === 2 ? 2 : 0,
        })
      }
      const un = Math.round((W * H) / 9000)
      U = []
      for (let i = 0; i < un; i++) {
        U.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
          s: 0.9 + Math.random() * 1.1,
          ph: Math.random() * 6.283,
          sp: 0.0006 + Math.random() * 0.0014,
          a: 0.2 + Math.random() * 0.28,
        })
      }
    }

    const frame = (t) => {
      const dt = Math.min(t - last, 50)
      last = t
      cx.clearRect(0, 0, W, H)

      const live = t - lastMove < 2500
      const px = live ? M.x : W * (0.5 + 0.36 * Math.sin(t * 0.00021))
      const py = live ? M.y : H * (0.5 + 0.32 * Math.sin(t * 0.00029 + 1.3))
      const reach = live ? R : R * 0.85
      const decay = Math.pow(0.985, dt / 16.67)
      const fdec = Math.pow(0.95, dt / 16.67)

      // dust
      cx.fillStyle = INK
      for (const u of U) {
        u.x += u.vx
        u.y += u.vy
        if (u.x < 0) u.x = W
        else if (u.x > W) u.x = 0
        if (u.y < 0) u.y = H
        else if (u.y > H) u.y = 0
        cx.globalAlpha = u.a * (0.65 + 0.35 * Math.sin(t * u.sp + u.ph))
        cx.fillRect(u.x, u.y, u.s, u.s)
      }

      // nodes: wander, ease toward the pointer a little, spring back, fade
      for (const p of N) {
        const bx = p.hx + Math.sin(t * p.sx + p.ax) * p.rad
        const by = p.hy + Math.cos(t * p.sy + p.ay) * p.rad
        const dx = px - bx
        const dy = py - by
        const d = Math.sqrt(dx * dx + dy * dy)
        const g = d < reach * 1.1 ? 1 - d / (reach * 1.1) : 0
        p.ox += (dx * 0.28 * g - p.ox) * 0.06
        p.oy += (dy * 0.28 * g - p.oy) * 0.06
        p.x = bx + p.ox
        p.y = by + p.oy
        p.a = Math.max(p.a * decay, Math.pow(g, 0.7))
        p.v = Math.max(p.a, 0.16)
        p.fl *= fdec
        p.br = 0.5 + 0.5 * Math.sin(t * 0.002 * p.sp + p.ph)
      }

      // links, bucketed by brightness so each bucket is a single stroke
      Bk.forEach((b) => (b.length = 0))
      for (let i = 0; i < N.length; i++) {
        const a = N[i]
        for (let j = i + 1; j < N.length; j++) {
          const b = N[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < LINK * LINK) {
            const al = Math.min(a.v, b.v) * (1 - Math.sqrt(d2) / LINK) * 0.9 + Math.max(a.fl, b.fl) * 0.15
            if (al < 0.03) continue
            Bk[Math.min(NB - 1, (al * 10) | 0)].push(a.x, a.y, b.x, b.y)
          }
        }
      }
      for (let k = 0; k < NB; k++) {
        const arr = Bk[k]
        if (!arr.length) continue
        const al = (k + 0.5) / 10
        cx.beginPath()
        for (let q = 0; q < arr.length; q += 4) {
          cx.moveTo(arr[q], arr[q + 1])
          cx.lineTo(arr[q + 2], arr[q + 3])
        }
        if (k >= 3) {
          cx.lineWidth = 4
          cx.strokeStyle = GLOW
          cx.globalAlpha = al * 0.16
          cx.stroke()
        }
        cx.lineWidth = 1
        cx.strokeStyle = LINE
        cx.globalAlpha = Math.min(1, al * 1.05)
        cx.stroke()
      }

      // spontaneous flashes + signals travelling along lit links
      if (Math.random() < 0.02) N[(Math.random() * N.length) | 0].fl = 1
      if (S.length < 14 && Math.random() < 0.14) {
        for (let tries = 0; tries < 6; tries++) {
          const a = N[(Math.random() * N.length) | 0]
          if (a.v < 0.3) continue
          const off = (Math.random() * N.length) | 0
          for (let k = 0; k < N.length; k++) {
            const b = N[(k + off) % N.length]
            if (b === a) continue
            const dx = a.x - b.x
            const dy = a.y - b.y
            if (dx * dx + dy * dy < LINK * LINK * 0.8) {
              S.push({ a, b, t: 0, c: k % 3 })
              break
            }
          }
          break
        }
      }
      S = S.filter((s) => {
        s.t += dt * 0.0016
        if (s.t >= 1) {
          s.b.fl = 1
          return false
        }
        const x = s.a.x + (s.b.x - s.a.x) * s.t
        const y = s.a.y + (s.b.y - s.a.y) * s.t
        halo(s.c, x, y, 28, 0.95)
        cx.globalAlpha = 1
        cx.fillStyle = INK
        cx.beginPath()
        cx.arc(x, y, 1.8, 0, 6.283)
        cx.fill()
        return true
      })

      // glowing nodes: halo + dark core
      for (const p of N) {
        halo(p.c, p.x, p.y, p.r * (6 + p.v * 10 + p.fl * 12 + p.br * 2), 0.12 + p.v * 0.55 + p.fl * 0.4 + p.br * 0.08)
        cx.globalAlpha = 0.45 + 0.5 * p.v
        cx.fillStyle = INK
        cx.beginPath()
        cx.arc(p.x, p.y, p.r * (0.7 + 0.6 * p.v + 0.4 * p.fl), 0, 6.283)
        cx.fill()
      }

      // soft light that follows the pointer
      if (live) halo(0, px, py, 200, 0.22)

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
