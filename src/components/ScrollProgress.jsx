import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const ref = useRef(null)
  useEffect(() => {
    const onScroll = () => {
      const s = document.documentElement
      const max = s.scrollHeight - innerHeight
      if (ref.current) ref.current.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%'
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return <div id="bar" ref={ref} />
}
