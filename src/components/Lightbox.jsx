import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useLightbox } from './LightboxContext'
import InfoCard from './InfoCard'

const tf = (r, f) => `translate(${r.left - f.left}px,${r.top - f.top}px) scale(${r.width / f.width})`

export default function Lightbox() {
  const { open, closing, requestClose, finishClose } = useLightbox()
  const overlay = useRef(null)
  const card = useRef(null)

  // FLIP: start the big card exactly over the source card, then glide to the centre
  useLayoutEffect(() => {
    if (!open) return
    const b = card.current
    const r = open.el.getBoundingClientRect()
    const f = b.getBoundingClientRect()
    b.style.transition = 'none'
    b.style.transform = tf(r, f)
    b.offsetWidth // flush styles
    b.style.transition = ''
    overlay.current.classList.add('on')
    b.style.transform = 'none'
  }, [open])

  // and back into the stack when closing
  useEffect(() => {
    if (!open || !closing) return
    const b = card.current
    b.style.transform = tf(open.el.getBoundingClientRect(), b.getBoundingClientRect())
    overlay.current.classList.remove('on')
    const t = setTimeout(finishClose, 620)
    return () => clearTimeout(t)
  }, [open, closing, finishClose])

  if (!open) return null
  return createPortal(
    <div
      ref={overlay}
      className="lb"
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose()
      }}
    >
      <InfoCard item={open.item} id={open.id} big cardRef={card} onBack={requestClose} />
    </div>,
    document.body
  )
}
