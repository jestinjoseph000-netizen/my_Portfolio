import { useRef } from 'react'
import { useLightbox } from './LightboxContext'

// Dark content card used by Projects and Certificates.
// big=true renders the enlarged, readable version inside the lightbox.
export default function InfoCard({ item, id, big = false, canOpen = true, cardRef, onBack }) {
  const { openCard, activeId } = useLightbox()
  const ownRef = useRef(null)
  const hidden = !big && activeId === id

  const open = () => {
    if (canOpen) openCard(item, ownRef.current, id)
  }

  const interactive = big
    ? {}
    : {
        tabIndex: 0,
        role: 'button',
        onClick: open,
        onKeyDown: (e) => {
          if (e.key === 'Enter') open()
        },
      }

  return (
    <div
      ref={big ? cardRef : ownRef}
      className={big ? 'card big' : 'card zm'}
      style={hidden ? { visibility: 'hidden' } : undefined}
      {...interactive}
    >
      {big && (
        <button className="back" type="button" onClick={onBack}>
          ← Back
        </button>
      )}
      <div className="ph">{item.image ? <img src={item.image} alt={item.title} /> : item.placeholder}</div>
      {item.label && <small>{item.label}</small>}
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <p className="more">{item.more}</p>
      {!big && <em className="hint">Tap to read ↗</em>}
    </div>
  )
}
