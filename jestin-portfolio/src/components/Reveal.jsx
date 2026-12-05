import { useEffect, useRef, useState } from 'react'

// Scroll-triggered entrance. variant: up | left | right | zoom | wipe | (none)
// shuffle: cards fly in from a random offset/rotation (set via style --x --y --r)
export default function Reveal({ as: Tag = 'div', variant = 'up', shuffle = false, delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const base = shuffle ? 'shuf' : `rv${variant ? ` r-${variant}` : ''}`
  const cls = [base, seen ? 'in' : '', className].filter(Boolean).join(' ')

  return (
    <Tag ref={ref} className={cls} style={{ ...(delay ? { transitionDelay: `${delay}ms` } : null), ...style }} {...rest}>
      {children}
    </Tag>
  )
}
