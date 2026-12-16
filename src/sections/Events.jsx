import { EVENTS } from '../content'
import Headline from '../components/Reveal'

export default function Events() {
  return (
    <section id="events" data-section className="band">
      <div className="shell">
        <Headline className="t-lg text-center" lines={['Two cities in 2027.']} />
        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid gap-5 lg:grid-cols-2">
          {EVENTS.map((e) => (
            <article className="city cut" key={e.id}>
              <img src={e.image} alt={e.alt} loading="lazy" />
              <h3 className="head t-xl">{e.city}</h3>
              <p className="mt-3 text-[clamp(1.1rem,1.4vw,1.3rem)] font-semibold">{e.dates}<br />{e.venue}</p>
              <p className="mt-4 max-w-[34rem] text-[#dedaee]">{e.blurb} {e.stats}. Passes from {e.price} {e.until}.</p>
              <a className="btn mt-7 self-start" href={e.url} target="_blank" rel="noopener">Explore {e.city}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
