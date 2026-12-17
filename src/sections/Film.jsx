import { useEffect, useRef, useState } from 'react'
import { EVENTS, FILM } from '../content'
import { createFrameEngine } from '../lib/frameEngine'
import { gsap, ScrollTrigger, goTo, isPhone, reduced } from '../lib/motion'
import Logo from '../components/Logo'

const Lines = ({ children }) => <span className="rise"><span>{children}</span></span>

/** Positions of the original film frames among all the pictures. The phone set keeps every second picture. */
function restFrames(phone) {
  const keys = [0]
  for (const [n, per] of FILM.steps) for (let i = 0; i < n; i++) keys.push(keys.at(-1) + per)
  return phone ? keys.map((k) => Math.ceil(k / 2)) : keys
}

export default function Film({ onPass }) {
  const root = useRef(), canvas = useRef(), bar = useRef(), pct = useRef()
  const [phone] = useState(isPhone)
  const [ready, setReady] = useState(reduced)
  const dir = phone ? 'film-2/m' : 'film-2/d'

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
    show('.cap-dubai', 0.06, 0.105, 0.19, 0.235); veil(0.055, 0.1, 0.19, 0.235)
    // 0.24 to 0.39: past the towers, nothing on top
    show('.cap-sky', 0.395, 0.43, 0.465, 0.495); veil(0.395, 0.43, 0.465, 0.495, 0.6)
    show('.cap-palm', 0.525, 0.565, 0.625, 0.66); veil(0.525, 0.565, 0.625, 0.66, 0.8)
    // 0.66 to 0.88: over the pool, through the doors and into the hall
    show('.cap-final', 0.885, 0.94); tl.fromTo('.film-floor', { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.87)
    tl.to('.dates', { opacity: 0, duration: 0.03 }, 0.82).set('.dates', { visibility: 'hidden' }, 0.85)
    tl.set({}, {}, 1)

    const engine = createFrameEngine(canvas.current, {
      dir, count: phone ? FILM.phoneFrames : FILM.frames, keys: restFrames(phone), ease: phone ? 0.2 : 0.15,
      onFrame: (p) => { if (!reduced) tl.progress(p) },
      onProgress: (p) => {
        if (bar.current) { bar.current.style.transform = `scaleX(${p})`; pct.current.textContent = `${Math.round(p * 100)}%` }
        if (p >= 1) setReady(true)
      },
    })
    // The picture must always reach the bottom of the screen. Phone browsers hide their toolbar while you scroll,
    // which makes the screen taller, so the stage takes the tallest size seen and never shrinks back mid-scroll.
    const stage = q('.film-stage')[0]
    let width = innerWidth, tall = 0
    const fit = () => {
      if (innerWidth !== width) { width = innerWidth; tall = 0 }
      const t = Math.max(tall, innerHeight, Math.ceil(visualViewport?.height || 0))
      if (t !== tall) { tall = t; stage.style.minHeight = `${t + 1}px` }
    }
    fit(); addEventListener('resize', fit); visualViewport?.addEventListener('resize', fit)
    const unfit = () => { removeEventListener('resize', fit); visualViewport?.removeEventListener('resize', fit) }
    const patience = setTimeout(() => setReady(true), 7000)
    if (reduced) { tl.progress(1); engine.jump(1); engine.play(); return () => { unfit(); clearTimeout(patience); engine.destroy(); tl.kill() } }

    const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: () => `+=${el.offsetHeight - stage.offsetHeight}`, invalidateOnRefresh: true, onUpdate: (s) => engine.set(s.progress), onRefresh: (s) => engine.set(s.progress) })
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? engine.play() : engine.pause()))
    io.observe(el)
    return () => { unfit(); clearTimeout(patience); io.disconnect(); st.kill(); tl.kill(); engine.destroy() }
  }, [dir, phone])

  const [dubai, danang] = EVENTS
  return (
    <section id="film" ref={root} className={`film ${reduced ? 'still' : ''}`} data-section>
      <div className="film-stage">
        <img className="film-poster" src={`${dir}/000.webp`} alt="" fetchPriority="high" />
        <canvas ref={canvas} role="img" aria-label="Film: the camera crosses the coast and the desert to Dubai, passes the Burj Khalifa, drops through cloud to The Palm, flies over the hotel pools, through its doors and into the Unchained Summit Dubai hall" />
        <div className="film-veil" /><div className="film-foot" /><div className="film-floor" />

        <div className="film-ui">
          <div className="cap cap-dubai">
            <h2 className="head t-xl"><Lines>See you</Lines><Lines>in Dubai.</Lines></h2>
          </div>
          <div className="cap cap-sky">
            <h2 className="head t-xl"><Lines>Curated.</Lines><Lines>Not crowded.</Lines></h2>
          </div>
          <div className="cap cap-palm">
            <h2 className="head t-xl"><Lines>Two days</Lines><Lines>on The Palm.</Lines></h2>
          </div>
          <div className="cap cap-final">
            <h1 className="head t-lg"><Lines>Web3, unchained.</Lines></h1>
            <p className="soft mt-3 max-w-[36rem] text-[1.1rem]">The summit series for the founders, investors and institutions building digital assets.</p>
            <p className="soft mt-2 font-semibold">{dubai.city}, {dubai.dates}<br className="sm:hidden" /><span className="hidden sm:inline">&ensp;and&ensp;</span>{danang.city}, {danang.dates}</p>
            <div className="soft mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              <button className="btn" onClick={onPass}>Get your pass</button>
              <button className="link border-0 bg-transparent p-0 text-white" onClick={() => goTo('speakers')}>See who has spoken</button>
            </div>
          </div>
          <div className="dates">{[dubai, danang].map((e) => <span key={e.id}><strong>{e.dates}</strong> {e.venue}</span>)}</div>
        </div>

        <div className={`loader ${ready ? 'done' : ''}`} aria-hidden="true"><Logo /><b><i ref={bar} style={{ transform: 'scaleX(0)' }} /></b><span ref={pct} className="tabular-nums">0%</span></div>
      </div>
    </section>
  )
}
