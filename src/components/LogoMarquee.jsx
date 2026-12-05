import { skills } from '../data/content'
import { Logo } from './LogoSprite'

// Endless strip of every tool from the Skills data
export default function LogoMarquee() {
  const seen = new Set()
  const list = skills.flatMap((s) => s.items).filter((it) => (seen.has(it.logo) ? false : seen.add(it.logo)))
  const row = [...list, ...list]
  return (
    <div className="marq" aria-hidden="true">
      <div className="track">
        {row.map((it, i) => (
          <span className="mi" key={i}><Logo name={it.logo} />{it.name}</span>
        ))}
      </div>
    </div>
  )
}
