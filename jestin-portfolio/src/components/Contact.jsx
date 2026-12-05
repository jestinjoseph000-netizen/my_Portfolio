import { useState } from 'react'
import { contact, profile } from '../data/content'
import Reveal from './Reveal'

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  // opens the visitor's mail app with the message pre-filled (no backend needed)
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${f.name || 'a visitor'}`)
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact">
      <div className="wrap contact">
        <Reveal variant="zoom">
          <h2>{contact.heading}</h2>
          <p>{contact.text}</p>
        </Reveal>
        <div className="cgrid">
          <Reveal variant="left">
            {contact.info.map((c) => (
              <div className="card ci" key={c.k}>
                <small>{c.k}</small>
                <b>{c.v}</b>
              </div>
            ))}
            <div className="row">
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </Reveal>
          <Reveal variant="right">
            <form className="card cf" onSubmit={submit}>
              <label>Name<input required value={f.name} onChange={set('name')} placeholder="Your name" /></label>
              <label>Email<input required type="email" value={f.email} onChange={set('email')} placeholder="you@company.com" /></label>
              <label>Message<textarea required rows="5" value={f.message} onChange={set('message')} placeholder="Tell me about the role or project…" /></label>
              <button className="btn fill" type="submit">Send message <i>→</i></button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
