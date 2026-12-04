import { skills } from '../data/content'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'
import { Logo } from './LogoSprite'

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '60px 0' }}>
      <div className="wrap">
        <SectionTitle title="Skills" sub="tools I build with" />
        <div className="skills">
          {skills.map((s, i) => (
            <Reveal
              key={s.title}
              shuffle
              delay={i * 120}
              style={{ '--x': `${s.from[0]}px`, '--y': `${s.from[1]}px`, '--r': `${s.from[2]}deg` }}
            >
              <div className="card sk" style={{ '--k': s.color, '--d': `${-i}s` }}>
                <small>{s.label}</small>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="chips">
                  {s.items.map((it) => (
                    <span key={it.name}><Logo name={it.logo} />{it.name}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
