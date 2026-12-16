import { useEffect, useRef } from 'react'
import { STATS } from '../content'
import { gsap, ScrollTrigger, reduced } from '../lib/motion'

const TEXT = 'Unchained Summit puts the founders, investors, institutions and innovators shaping digital assets in the same room. Every speaker and every session is hand‑picked, because the value of a summit is who you meet there.'

function Stat({ value, prefix = '', suffix = '', label }) {
  const n = useRef()
  useEffect(() => {
    if (reduced) return
    const o = { v: 0 }
    const t = gsap.to(o, { v: value, duration: 1.8, ease: 'expo.out', onUpdate: () => { n.current.textContent = Math.round(o.v).toLocaleString('en') }, scrollTrigger: { trigger: n.current, start: 'top 90%' } })
    return () => { t.scrollTrigger?.kill(); t.kill() }
  }, [value])
  return (
    <div>
      <dd className="head whitespace-nowrap text-[clamp(2rem,4.5vw,5rem)]">{prefix}<span ref={n}>{value.toLocaleString('en')}</span>{suffix}</dd>
      <dt className="mx-auto mt-3 max-w-[16rem] text-mute">{label}</dt>
    </div>
  )
}

export default function About() {
  const p = useRef()
  useEffect(() => {
    if (reduced) return
    const w = [...p.current.children]
    const st = ScrollTrigger.create({ trigger: p.current, start: 'top 78%', end: 'bottom 48%', onUpdate: (s) => { const k = s.progress * (w.length + 3); w.forEach((x, i) => { x.style.color = i < k ? '' : '#4B4180' }) } })
    w.forEach((x) => { x.style.color = '#4B4180' })
    return () => st.kill()
  }, [])
  return (
    <section id="about" data-section className="band shell text-center">
      <h2 className="sr-only">About Unchained Summit</h2>
      <p ref={p} className="head mx-auto max-w-[23em] text-[clamp(1.6rem,3.5vw,3.5rem)]" style={{ lineHeight: 1.14 }}>
        {TEXT.split(' ').map((w, i) => <span key={i}>{w} </span>)}
      </p>
      <dl className="mt-[clamp(4.5rem,9vw,9rem)] grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.1fr_.85fr_.75fr_1.3fr]">{STATS.map((s) => <Stat key={s.label} {...s} />)}</dl>
      <p className="mt-10 text-[.94rem] text-mute">Figures published for Unchained Summit Dubai.</p>
    </section>
  )
}
