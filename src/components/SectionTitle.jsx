import Reveal from './Reveal'

export default function SectionTitle({ title, sub }) {
  return (
    <>
      <Reveal as="h2" className="title">{title}</Reveal>
      <Reveal as="p" className="sub">{sub}</Reveal>
    </>
  )
}
