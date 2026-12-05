import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from '../data/content'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'
import InfoCard from './InfoCard'
import { useLightbox } from './LightboxContext'

// 3D ring that rotates by itself. Arrows work; a tapped card pauses it.
export default function Projects() {
  const { heldRef } = useLightbox()
  const [cur, setCur] = useState(0)
  const [R, setR] = useState(390)
  const timer = useRef(null)
  const n = projects.length
  const ang = 360 / n

  useEffect(() => {
    const fit = () => setR(innerWidth < 700 ? 230 : 390)
    fit()
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [])

  const auto = useCallback(() => {
    clearInterval(timer.current)
    timer.current = setInterval(() => {
      if (!heldRef.current) setCur((c) => c + 1)
    }, 4600)
  }, [heldRef])

  useEffect(() => {
    auto()
    return () => clearInterval(timer.current)
  }, [auto])

  const go = (d) => {
    setCur((c) => c + d)
    auto()
  }

  return (
    <section id="work">
      <div className="wrap">
        <SectionTitle title="Work" sub="projects rotate on their own. tap one to read it, or use the arrows" />
        <Reveal variant="zoom" className="stage">
          <div className="ring" style={{ transform: `translateZ(-${R}px) rotateY(${-cur * ang}deg)` }}>
            {projects.map((p, i) => {
              let d = Math.abs((((i - cur) % n) + n) % n)
              d = Math.min(d, n - d)
              return (
                <div
                  className="pc"
                  key={p.title}
                  style={{ transform: `rotateY(${i * ang}deg) translateZ(${R}px)`, opacity: d === 0 ? 1 : 0.4 }}
                >
                  <InfoCard item={p} id={`p${i}`} />
                </div>
              )
            })}
          </div>
        </Reveal>
        <div className="ctrl">
          <button onClick={() => go(-1)} aria-label="Previous project">←</button>
          <button onClick={() => go(1)} aria-label="Next project">→</button>
        </div>
      </div>
    </section>
  )
}
