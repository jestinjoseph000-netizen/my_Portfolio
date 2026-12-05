import { journey } from '../data/content'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

export default function Journey() {
  return (
    <section id="journey" className="alt">
      <div className="wrap">
        <SectionTitle title="Journey" sub="experience and education" />
        <Reveal variant={null} className="tl">
          {journey.map((j, i) => (
            <Reveal key={j.title} variant={i % 2 === 0 ? 'left' : 'right'}>
              <small>{j.when}</small>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </Reveal>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
