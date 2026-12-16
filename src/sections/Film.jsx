import { useEffect, useRef, useState } from 'react'
import { EVENTS, FILM } from '../content'
import { createFrameEngine } from '../lib/frameEngine'
import { gsap, ScrollTrigger, goTo, isPhone, reduced } from '../lib/motion'
import Logo from '../components/Logo'

const Lines = ({ children }) => <span className="rise"><span>{children}</span></span>

export default function Film({ onPass }) {
  const root = useRef(), canvas = useRef(), bar = useRef(), pct = useRef()
  const [phone] = useState(isPhone)
  const [ready, setReady] = useState(reduced)
  const dir = phone ? 'film/m' : 'film/d'

  useEffect(() => {
    const el = root.current, q = gsap.utils.selector(el)
    // Captions sit on a timeline as long as the film and follow the frame on screen, not raw scroll,
    // so words and picture never drift apart. Numbers are shares of the film, 0 to 1.
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
    const show = (sel, a, b, c, d) => {
      tl.set(sel, { visibility: 'visible' }, a)
        .fromTo(q(`${sel} .rise > span`), { yPercent: 118 }, { yPercent: 0, duration: b - a, ease: 'power3.out', stagger: 0.006 }, a)
        .fromTo(q(`${sel} .soft`), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: b - a, ease: 'power2.out' }, a + 0.01)
      if (c) tl.to(sel, { opacity: 0, y: -40, duration: d - c, ease: 'power1.in' }, c).set(sel, { visibility: 'hidden' }, d)
    }
    const veil = (a, b, c, d, o = 1) => tl.to('.film-veil', { opacity: o, duration: b - a }, a).to('.film-veil', { opacity: 0, duration: d - c }, c)
    show('.cap-dubai', 0.035, 0.085, 0.2, 0.25); veil(0.03, 0.08, 0.2, 0.25)
    show('.cap-sky', 0.37, 0.42, 0.485, 0.525); veil(0.37, 0.42, 0.485, 0.525, 0.7)
    // 0.53 to 0.72: the jet and the logo have the frame to themselves
    show('.cap-danang', 0.755, 0.79, 0.835, 0.865)
    show('.cap-final', 0.885, 0.935)
    tl.to('.dates', { opacity: 0, duration: 0.03 }, 0.86).set('.dates', { visibility: 'hidden' }, 0.89)
    tl.set({}, {}, 1)

    const engine = createFrameEngine(canvas.current, {
      dir, count: phone ? FILM.phoneFrames : FILM.frames, ease: phone ? 0.2 : 0.15,
      onFrame: (p) => { if (!reduced) tl.progress(p) },
      onProgress: (p) => {
        if (bar.current) { bar.current.style.transform = `scaleX(${p})`; pct.current.textContent = `${Math.round(p * 100)}%` }
        if (p >= 1) setReady(true)
      },
    })
    const patience = setTimeout(() => setReady(true), 7000)
    if (reduced) { tl.progress(1); engine.jump(1); engine.play(); return () => { clearTimeout(patience); engine.destroy(); tl.kill() } }

    const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', onUpdate: (s) => engine.set(s.progress), onRefresh: (s) => engine.set(s.progress) })
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? engine.play() : engine.pause()))
    io.observe(el)
    return () => { clearTimeout(patience); io.disconnect(); st.kill(); tl.kill(); engine.destroy() }
  }, [dir, phone])

  const [dubai, danang] = EVENTS
  return (
    <section id="film" ref={root} className={`film ${reduced ? 'still' : ''}`} data-section>
      <div className="film-stage">
        <img className="film-poster" src={`${dir}/000.webp`} alt="" fetchPriority="high" />
        <canvas ref={canvas} role="img" aria-label="Film: the camera rises over the Dubai shoreline at sunset, climbs through cloud, an Unchained Summit jet sweeps past, and the camera descends to a river city at dusk" />
        <div className="film-veil" /><div className="film-foot" />

        <div className="cap cap-dubai">
          <h2 className="head t-xl"><Lines>It takes off</Lines><Lines>in Dubai.</Lines></h2>
        </div>
        <div className="cap cap-sky">
          <h2 className="head t-xl"><Lines>Curated.</Lines><Lines>Not crowded.</Lines></h2>
        </div>
        <div className="cap cap-danang">
          <h2 className="head t-xl"><Lines>It lands</Lines><Lines>in Da Nang.</Lines></h2>
        </div>
        <div className="cap cap-final">
          <h1 className="head t-xl"><Lines>Web3, unchained.</Lines></h1>
          <p className="soft mt-4 max-w-[36rem] text-[1.1rem]">The summit series for the founders, investors and institutions building digital assets.</p>
          <p className="soft mt-3 font-semibold">{dubai.city}, {dubai.dates}<br className="sm:hidden" /><span className="hidden sm:inline">&ensp;and&ensp;</span>{danang.city}, {danang.dates}</p>
          <div className="soft mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <button className="btn" onClick={onPass}>Get your pass</button>
            <button className="link border-0 bg-transparent p-0 text-white" onClick={() => goTo('speakers')}>See who has spoken</button>
          </div>
        </div>

        <div className="dates">{[dubai, danang].map((e) => <span key={e.id}><strong>{e.dates}</strong> {e.id === 'dubai' ? e.venue : e.venue}</span>)}</div>

        <div className={`loader ${ready ? 'done' : ''}`} aria-hidden="true"><Logo /><b><i ref={bar} style={{ transform: 'scaleX(0)' }} /></b><span ref={pct} className="tabular-nums">0%</span></div>
      </div>
    </section>
  )
}
