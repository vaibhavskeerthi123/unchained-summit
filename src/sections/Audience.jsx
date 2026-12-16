import { useEffect, useRef } from 'react'
import { REGIONS, ROLES, WHO } from '../content'
import { gsap, reduced } from '../lib/motion'
import Headline from '../components/Reveal'

const SHADES = ['#FF6B00', '#3E5BEA', '#8C9CF3', '#FFFFFF', '#4B4180']

export default function Audience() {
  const ref = useRef()
  useEffect(() => {
    if (reduced) return
    const c = gsap.context(() => {
      gsap.from('.hundred i', { opacity: 0, duration: 0.5, ease: 'expo.out', stagger: { amount: 0.9, from: 'start' }, scrollTrigger: { trigger: '.hundred', start: 'top 80%' } })
      gsap.utils.toArray('.region').forEach((r) => gsap.from(r, { clipPath: 'inset(0 100% 0 0)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: r, start: 'top 85%' } }))
    }, ref)
    return () => c.revert()
  }, [])
  const people = ROLES.flatMap((r) => Array(r.n).fill(r.color))
  return (
    <section id="audience" ref={ref} data-section className="band shell">
      <Headline className="t-lg text-center" lines={['44 in every 100 people', 'lead the company or the fund.']} />
      <div className="hundred mt-[clamp(2.5rem,5vw,5rem)]" role="img" aria-label="100 marks coloured by role: 44 founders, general partners and C-level, 18 directors, 14 senior managers, 24 advisors, consultants and freelancers">
        {people.map((c, i) => <i key={i} style={{ '--c': c }} />)}
      </div>
      <ul className="mt-8 grid list-none gap-x-8 gap-y-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {ROLES.map((r) => <li key={r.label} className="flex gap-4"><i className="mt-1.5 h-7 w-7 shrink-0" style={{ background: r.color }} /><span><strong className="head block text-[1.9rem]">{r.n}%</strong>{r.label}</span></li>)}
      </ul>

      <div className="mt-[clamp(5rem,10vw,10rem)] grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20">
        <div>
          <h3 className="sr-only">Who attends</h3>
          <ul className="head list-none p-0 text-[clamp(1.9rem,3.6vw,3.6rem)]" style={{ lineHeight: 1.14 }}>{WHO.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
        <div className="flex flex-col justify-between gap-12">
          <h3 className="head t-md">Where they come from</h3>
          {REGIONS.map((r) => (
            <div key={r.city}>
              <p className="mb-3 text-[1.2rem] font-semibold">{r.city}</p>
              <div className="region" aria-hidden="true">{r.parts.map(([l, n], i) => <i key={l} style={{ width: `${n}%`, '--c': SHADES[i] }} />)}</div>
              <ul className="mt-4 flex list-none flex-wrap gap-x-7 gap-y-2 p-0">{r.parts.map(([l, n], i) => <li key={l} className="flex items-center gap-2"><i className="h-3 w-3" style={{ background: SHADES[i] }} />{l} {n}%</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-12 text-[.94rem] text-center text-mute">Attendee breakdowns as published on the Dubai and Vietnam event pages.</p>
    </section>
  )
}
