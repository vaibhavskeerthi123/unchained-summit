import { useEffect, useRef, useState } from 'react'
import { NAV } from '../content'
import { ScrollTrigger, goTo, holdScroll } from '../lib/motion'
import Logo from './Logo'

export default function Nav({ onPass }) {
  const bar = useRef()
  const [open, setOpen] = useState(false)
  const [here, setHere] = useState('')

  useEffect(() => {
    const el = bar.current
    const sections = [...document.querySelectorAll('[data-section]')]
    let current
    const film = document.getElementById('film')
    const main = ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (t) => {
        const on = sections.find((x) => { const r = x.getBoundingClientRect(); return r.top <= 40 && r.bottom > 40 })
        if (on && on !== current) { current = on; setHere(on.id) }
        const past = t.scroll() > film.offsetHeight - innerHeight * 1.12
        el.classList.toggle('hide', past && t.direction === 1)
      },
    })
    return () => main.kill()
  }, [])
  useEffect(() => {
    holdScroll(open)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc); return () => removeEventListener('keydown', esc)
  }, [open])

  const jump = (id) => { setOpen(false); holdScroll(false); goTo(id) }
  return (
    <>
      <header ref={bar} className="nav" onFocus={() => bar.current.classList.remove('hide')}>
        <nav className="nav-in" aria-label="Main">
          <a href="#film" aria-label="Unchained Summit, back to top" onClick={(e) => { e.preventDefault(); jump('top') }}>
            <Logo />
          </a>
          <ul>{NAV.map(([label, id]) => <li key={id}><button aria-current={here === id ? 'true' : undefined} onClick={() => jump(id)}>{label}</button></li>)}</ul>
          <button className="btn" onClick={onPass}>Get your pass</button>
          <button className="burger" aria-expanded={open} aria-controls="sheet" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
        </nav>
      </header>
      <div id="sheet" className={`sheet ${open ? 'open' : ''}`}>
        {NAV.map(([label, id]) => <button key={id} className="head" onClick={() => jump(id)}>{label}</button>)}
        <p className="mt-8 text-mute">Dubai, 19–20 April 2027<br />Da Nang, 27–28 May 2027</p>
      </div>
    </>
  )
}
