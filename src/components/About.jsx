import { useEffect, useRef, useState } from 'react'
import { about, profile } from '../data/content'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

function CountUp({ to }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    let iv
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      let k = 0
      iv = setInterval(() => {
        k += 1
        setV(k)
        if (k >= to) clearInterval(iv)
      }, 400)
    })
    io.observe(ref.current)
    return () => {
      io.disconnect()
      clearInterval(iv)
    }
  }, [to])
  return <b ref={ref}>{v}</b>
}

export default function About() {
  return (
    <section id="about" className="alt">
      <div className="wrap">
        <SectionTitle title="About" sub="who I am" />
        <div className="about">
          <Reveal variant="left" className="photo">
            {profile.aboutPhoto ? (
              <img src={profile.aboutPhoto} alt={profile.name} />
            ) : (
              <div className="ph">
                <div>
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></svg>
                  <br />Your profile photo<br />4 : 5 portrait
                </div>
              </div>
            )}
          </Reveal>
          <Reveal variant={null} className="wipe-wrap">
            <div className="wp">
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <div className="facts">
                {about.facts.map((f) => (
                  <div key={f.k}><b>{f.k}</b>{f.v}</div>
                ))}
              </div>
            </div>
          </Reveal>
          <div className="stats">
            {about.stats.map((s, i) => (
              <Reveal key={s.label} variant="zoom" className="stat" delay={i * 150}>
                <CountUp to={s.n} />
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
