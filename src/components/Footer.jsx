import { profile } from '../data/content'

export default function Footer() {
  return <footer>© {new Date().getFullYear()} {profile.name} · built with {'<code/>'}</footer>
}
