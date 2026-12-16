import { useEffect, useRef } from 'react'
import { CONTACT, EVENTS, NAV } from '../content'
import { goTo, gsap, reduced } from '../lib/motion'
import Headline from '../components/Reveal'
import { Mark } from '../components/Logo'

export function Passes() {
  const img = useRef()
  useEffect(() => {
    if (reduced) return
    const t = gsap.fromTo(img.current, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.current.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } })
    return () => { t.scrollTrigger?.kill(); t.kill() }
  }, [])
  return (
    <section id="register" data-section className="last">
      <img ref={img} src="stills/clouds.webp" alt="" loading="lazy" />
      <div className="shell py-[clamp(8rem,17vw,17rem)] text-center">
        <Headline className="t-xl" lines={['Get in the room.']} />
        <p className="mx-auto mt-5 max-w-[36rem] text-[1.15rem]">Passes are at their lowest price now and go up as each summit gets closer.</p>
        <div className="mx-auto mt-12 grid max-w-[62rem] gap-4 md:grid-cols-2">
          {EVENTS.map((e) => (
            <a key={e.id} className="pass" href={e.tickets} target="_blank" rel="noopener">
              <span className="head t-lg">{e.city}</span>
              <span className="font-semibold">{e.dates}<br />{e.venue}</span>
              <span>From {e.price} {e.until}</span>
              <span className="mt-4"><span className="link font-semibold">Register now</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { emails, phones, social, legal } = CONTACT
  return (
    <footer id="contact" data-section className="overflow-clip pt-[clamp(4.5rem,8vw,8rem)]">
      <div className="shell grid gap-12 sm:grid-cols-2 xl:grid-cols-[minmax(0,2.7fr)_minmax(0,1fr)_minmax(0,.8fr)_minmax(0,.8fr)]">
        <div>
          <h2 className="head t-md">Talk to the team</h2>
          <dl className="mt-7 grid gap-x-8 gap-y-4 min-[1180px]:grid-cols-[auto_auto] min-[1180px]:justify-start min-[1180px]:gap-x-12">{emails.map(([l, e]) => <div key={e}><dt className="text-mute">{l}</dt><dd><a className="link whitespace-nowrap" href={`mailto:${e}`}>{e}</a></dd></div>)}</dl>
        </div>
        <div><h3 className="font-semibold">Call</h3><ul className="mt-4 grid list-none gap-3 p-0">{phones.map(([l, p]) => <li key={p}><span className="text-mute">{l}</span><br /><a className="link" href={`tel:${p.replace(/ /g, '')}`}>{p}</a></li>)}</ul></div>
        <div><h3 className="font-semibold">Follow</h3><ul className="mt-4 grid list-none gap-3 p-0">{social.map(([l, u]) => <li key={l}><a className="link" href={u} target="_blank" rel="noopener">{l}</a></li>)}</ul></div>
        <div><h3 className="font-semibold">On this page</h3><ul className="mt-4 grid list-none gap-3 p-0">{NAV.slice(0, 5).map(([l, id]) => <li key={id}><button className="link border-0 bg-transparent p-0 text-white" onClick={() => goTo(id)}>{l}</button></li>)}</ul></div>
      </div>
      <div className="shell mt-16 flex flex-wrap justify-between gap-x-8 gap-y-3 text-[.94rem] text-mute">
        <p>© 2026 Aeternum Consulting Ltd. All rights reserved.</p>
        <p className="flex flex-wrap gap-x-6 gap-y-2">{legal.map(([l, u]) => <a key={l} className="link" href={u} target="_blank" rel="noopener">{l}</a>)}</p>
      </div>
      <p className="mega mt-14 pb-[3vw]" aria-hidden="true"><Mark />Unchained Summit</p>
    </footer>
  )
}
