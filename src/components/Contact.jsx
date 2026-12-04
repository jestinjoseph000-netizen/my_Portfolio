import { contact, profile } from '../data/content'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" className="alt">
      <div className="wrap contact">
        <Reveal variant="zoom">
          <h2>{contact.heading}</h2>
          <p>{contact.text}</p>
          <div className="row">
            <a className="btn fill" href={`mailto:${profile.email}`}>Email me <i>→</i></a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
