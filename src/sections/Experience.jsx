import { EXPERIENCE } from '../content'
import Headline from '../components/Reveal'

export default function Experience() {
  return (
    <section id="experience" data-section className="band">
      <div className="shell">
        <Headline className="t-lg text-center" lines={['Two days,', 'seven ways to meet.']} />
        <div className="mt-[clamp(2.5rem,5vw,4.5rem)]">
          {EXPERIENCE.map(([title, text, link]) => (
            <article className="fmt" key={title}>
              <h3 className="head text-[clamp(1.8rem,3.8vw,3.9rem)]">{title}</h3>
              <div className="text-[1.1rem] text-mute"><p>{text}</p>{link && <a className="link mt-2 inline-block text-white" href={link[1]} target="_blank" rel="noopener">{link[0]}</a>}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
