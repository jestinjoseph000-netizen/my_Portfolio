import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <span>© {new Date().getFullYear()} {profile.name} · built with {'<code/>'}</span>
        <span className="fl">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href="#home">↑ Top</a>
        </span>
      </div>
    </footer>
  )
}
