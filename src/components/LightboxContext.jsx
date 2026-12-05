import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

// Tap a card → it lifts out and sticks so it can be read. Tapping outside,
// the Back button, Esc, or the phone's back button returns it to the stack.
// While a card is open, `heldRef.current` is true so rotating/shuffling pause.
const Ctx = createContext(null)
export const useLightbox = () => useContext(Ctx)

export function LightboxProvider({ children }) {
  const [open, setOpen] = useState(null) // { item, el, id }
  const [closing, setClosing] = useState(false)
  const openRef = useRef(null)
  const heldRef = useRef(false)
  const pushed = useRef(false)

  const startClose = useCallback(() => {
    if (openRef.current) setClosing(true)
  }, [])

  const requestClose = useCallback(() => {
    if (!openRef.current) return
    if (pushed.current) {
      pushed.current = false
      history.back() // popstate → startClose
    } else {
      startClose()
    }
  }, [startClose])

  const openCard = useCallback((item, el, id) => {
    if (openRef.current) return
    const o = { item, el, id }
    openRef.current = o
    heldRef.current = true
    setClosing(false)
    setOpen(o)
    document.documentElement.style.overflow = 'hidden'
    try {
      history.pushState({ lb: 1 }, '')
      pushed.current = true
    } catch {
      pushed.current = false
    }
  }, [])

  const finishClose = useCallback(() => {
    openRef.current = null
    heldRef.current = false
    setOpen(null)
    setClosing(false)
    document.documentElement.style.overflow = ''
  }, [])

  useEffect(() => {
    const onPop = () => {
      pushed.current = false
      startClose()
    }
    const onKey = (e) => {
      if (e.key === 'Escape') requestClose()
    }
    addEventListener('popstate', onPop)
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('popstate', onPop)
      removeEventListener('keydown', onKey)
    }
  }, [startClose, requestClose])

  const value = { open, closing, activeId: open ? open.id : null, heldRef, openCard, requestClose, finishClose }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
