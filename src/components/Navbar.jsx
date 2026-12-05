import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/content'

export default function Navbar() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      let cur = 'home'
      navLinks.forEach((l) => {
        const el = document.getElementById(l.id)
        if (el && scrollY >= el.offsetTop - 200) cur = l.id
      })
      setActive(cur)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="#home">{profile.firstName}</a>
        <div className="links">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'on' : ''}>{l.label}</a>
          ))}
        </div>
      </div>
    </nav>
  )
}
