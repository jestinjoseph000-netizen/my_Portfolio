import { useEffect, useRef, useState } from 'react'
import { certs } from '../data/content'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'
import InfoCard from './InfoCard'
import { useLightbox } from './LightboxContext'

// Auto-stacking deck: the top card flies off and drops to the back by itself.
export default function Certificates() {
  const { heldRef } = useLightbox()
  const [order, setOrder] = useState(certs.map((_, i) => i))
  const [out, setOut] = useState(null)
  const orderRef = useRef(order)

  useEffect(() => {
    let t2
    const iv = setInterval(() => {
      if (heldRef.current) return
      setOut(orderRef.current[0])
      t2 = setTimeout(() => {
        const o = orderRef.current
        const next = [...o.slice(1), o[0]]
        orderRef.current = next
        setOrder(next)
        setOut(null)
      }, 700)
    }, 3800)
    return () => {
      clearInterval(iv)
      clearTimeout(t2)
    }
  }, [heldRef])

  return (
    <section id="certs">
      <div className="wrap">
        <SectionTitle title="Certificates" sub="the stack shuffles itself. tap the top card to read it" />
        <Reveal variant="zoom" className="deck">
          {certs.map((c, i) => {
            const pos = order.indexOf(i)
            return (
              <div className="c" key={c.title} data-p={out === i ? 'out' : pos}>
                <InfoCard item={c} id={`c${i}`} canOpen={pos === 0 && out !== i} />
              </div>
            )
          })}
        </Reveal>
        <div className="dots">
          {certs.map((c, i) => <i key={c.title} className={i === order[0] ? 'on' : ''} />)}
        </div>
      </div>
    </section>
  )
}
