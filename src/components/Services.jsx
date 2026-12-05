import { services } from '../data/content'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <SectionTitle title="What I do" sub="how I can help your team" />
        <div className="svc">
          {services.map((s, i) => (
            <Reveal key={s.title} variant="up" delay={i * 120}>
              <div className="card sv" style={{ '--d': `${-i * 1.3}s` }}>
                <small>{s.label}</small>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
