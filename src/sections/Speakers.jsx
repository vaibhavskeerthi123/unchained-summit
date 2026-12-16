import { useEffect, useRef, useState } from 'react'
import { ALSO, SPEAKERS, SPEAKERS_URL, SPEAK_EMAIL } from '../content'
import Headline from '../components/Reveal'

export default function Speakers() {
  const rail = useRef()
  const [edge, setEdge] = useState([true, false])
  useEffect(() => {
    const r = rail.current
    const f = () => setEdge([r.scrollLeft < 8, r.scrollLeft > r.scrollWidth - r.clientWidth - 8])
    r.addEventListener('scroll', f, { passive: true }); f(); return () => r.removeEventListener('scroll', f)
  }, [])
  const move = (d) => rail.current.scrollBy({ left: d * rail.current.children[0].offsetWidth * 2, behavior: 'smooth' })
  return (
    <section id="speakers" data-section className="band">
      <div className="shell text-center">
        <Headline className="t-lg" lines={['The people who build it', 'have stood on this stage.']} />
        <p className="mx-auto mt-6 max-w-[38rem] text-[1.1rem] text-mute">A selection of speakers from past editions. Names for 2027 are announced on each event page.</p>
      </div>
      <div className="rail mt-[clamp(2.5rem,5vw,4.5rem)]" ref={rail} tabIndex={0} role="region" aria-label="Past speakers" onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); move(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1) } }}>
        {SPEAKERS.map((s) => (
          <article className="speaker" key={s.name}>
            <div className="face cut">
              <img src={s.photo} alt={`Portrait of ${s.name}`} loading="lazy" width="452" height="492" />
            </div>
            <h3 className="mt-5 text-[1.3rem] font-semibold leading-tight tracking-[-.02em]">{s.name}</h3>
            <p className="mt-1 font-semibold text-flame">{s.org}</p>
            <p className="text-mute">{s.role}</p>
          </article>
        ))}
      </div>
      <div className="mt-8 flex justify-center gap-3">
        {[['Previous speakers', -1, 'M15 5l-7 7 7 7'], ['Next speakers', 1, 'M9 5l7 7-7 7']].map(([l, d, p], i) => (
          <button key={l} className="round" aria-label={l} disabled={edge[i]} onClick={() => move(d)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={p} /></svg></button>
        ))}
      </div>
      <div className="shell mt-[clamp(3.5rem,6vw,6rem)]">
        <h3 className="head t-md text-center">Also on stage</h3>
        <ul className="wall mt-9">
          {ALSO.map((s) => (
            <li key={s.name}>
              <div className="face cut"><img src={s.photo} alt={`Portrait of ${s.name}`} loading="lazy" width="300" height="327" /></div>
              <h4 className="mt-3 font-semibold leading-tight">{s.name}</h4>
              <p className="mt-1 text-[.95rem] font-semibold leading-snug text-flame">{s.org}</p>
              <p className="mt-.5 text-[.95rem] leading-snug text-mute">{s.role}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
          <a className="btn" href={SPEAKERS_URL} target="_blank" rel="noopener">See all speakers</a>
          <p className="text-mute">To speak in 2027: <a className="link whitespace-nowrap text-white" href={`mailto:${SPEAK_EMAIL}`}>{SPEAK_EMAIL}</a></p>
        </div>
      </div>
    </section>
  )
}
