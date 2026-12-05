import { useEffect, useRef } from 'react'
import { profile } from '../data/content'
import CodeWindow from './CodeWindow'
import { Logo } from './LogoSprite'

const ORBIT = ['flutter', 'react', 'py', 'git', 'supa', 'dart']

export default function Hero() {
  const pw = useRef(null)

  // photo blob drifts slightly with the pointer (desktop only)
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches) return
    const onMove = (e) => {
      if (pw.current) pw.current.style.transform = `translate(${(e.clientX / innerWidth - 0.5) * 12}px,${(e.clientY / innerHeight - 0.5) * 12}px)`
    }
    addEventListener('mousemove', onMove)
    return () => removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section id="home">
      <div className="wrap hero">
        <div>
          <h1>
            <span className="ln"><span style={{ '--i': 0 }}>Hi,</span></span>
            <span className="ln"><span style={{ '--i': 1 }}>I’m <b>{profile.firstName}</b></span></span>
            <span className="ln"><span style={{ '--i': 2 }}>{profile.title}</span></span>
          </h1>
          <p className="tag">{profile.tagline}</p>
          <div className="row">
            <a className="btn fill" href="#contact">Contact <i>→</i></a>
            <a className="btn" href={profile.resume} download>Resume <i>↓</i></a>
            <a className="ico" href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" /></svg>
            </a>
            <a className="ico" href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>
            </a>
            <a className="ico" href={`mailto:${profile.email}`} aria-label="Email">
              <svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
            </a>
          </div>
          <CodeWindow />
        </div>

        <div className="pwrap" ref={pw}>
          <div className="orbit" />
          <div className="orb">
            {ORBIT.map((l, i) => (
              <div className="bd" key={l} style={{ '--a': `${i * 60}deg` }}>
                <div className="bi"><div className="bu"><Logo name={l} /></div></div>
              </div>
            ))}
          </div>
          <div className="blob">
            {profile.heroPhoto ? (
              <img src={profile.heroPhoto} alt={profile.name} style={profile.heroPhotoPosition ? { objectPosition: profile.heroPhotoPosition } : undefined} />
            ) : (
              <div>
                <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></svg>
                <br />Your photo
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
